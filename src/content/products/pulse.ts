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
      "A macOS menu-bar lamp for eight coding agents: see which has finished, failed or is waiting for you, read its reply and exactly what it changed, then jump to the terminal.",
    eyebrow: "Menu-bar lamp for coding agents",
    headline: "See which agents are done, and which need you.",
    lead: "One lamp in the menu bar for eight coding agents. Read what each one said and what it changed, then go to its terminal with one key.",
    summary: "Shows which coding agents finished, failed or wait for you.",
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
        "Prompts, replies and diffs sit in a database on this Mac that only you can read; results you have seen are kept for 14 days.",
    },
    releaseHighlights: {
      version: "v51.0.0",
      written: "2026-12-29",
      items: [
        "Disconnect now removes only what Pulse added. Up to version 50 it undid your own later edits to those settings too, so update before you disconnect.",
        "A turn’s changes leave out files edited before it. Where Pulse cannot measure everything, it says so.",
        "`↑` and `↓` move through sessions and the ones you have seen, and `⌘F` searches the code.",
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
              headline: "Vite is upgraded and all 214 tests pass.",
              meta: "OpenCode · web · main",
              changes: "+120 −34",
              state: "done",
              chip: "now",
            },
            {
              title: "Fix the flaky test",
              headline: "Bash swift test",
              meta: "Claude · storefront · fix/flaky-test",
              state: "running",
              chip: "now",
            },
            {
              title: "Review failing CI",
              headline: "Bash gh run view",
              meta: "Codex · api · main",
              state: "running",
              chip: "1m",
            },
            { title: "Idle 2", state: "idle" },
          ],
        },
      ],
      footnotes: ["Space Review", "↩ Terminal", "⌘D Seen"],
      lampSentence: "1 result ready to review",
      scenes: [
        {
          lamp: "running",
          headerStatus: "3 running",
          lampSentence: "3 agents running",
          rows: [
            {
              title: "Fix the flaky test",
              headline: "Bash swift test",
              meta: "Claude · storefront · fix/flaky-test",
              state: "running",
              chip: "now",
            },
            {
              title: "Upgrade Vite",
              headline: "Bash npm test",
              meta: "OpenCode · web · main",
              state: "running",
              chip: "now",
            },
            {
              title: "Review failing CI",
              headline: "Bash gh run view",
              meta: "Codex · api · main",
              state: "running",
              chip: "1m",
            },
            { title: "Idle 2", state: "idle" },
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
              headline: "Vite is upgraded and all 214 tests pass.",
              meta: "OpenCode · web · main",
              changes: "+120 −34",
              state: "done",
              chip: "now",
            },
            {
              title: "Fix the flaky test",
              headline: "Bash swift test",
              meta: "Claude · storefront · fix/flaky-test",
              state: "running",
              chip: "now",
            },
            {
              title: "Review failing CI",
              headline: "Bash gh run view",
              meta: "Codex · api · main",
              state: "running",
              chip: "1m",
            },
            { title: "Idle 2", state: "idle" },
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
              headline: "git push origin fix/flaky-test",
              wait: "Asked permission ·",
              meta: "Claude · storefront",
              state: "waiting",
              chip: "now",
            },
            {
              title: "Upgrade Vite",
              headline: "Vite is upgraded and all 214 tests pass.",
              meta: "OpenCode · web · main",
              changes: "+120 −34",
              state: "done",
              chip: "3m",
            },
            {
              title: "Review failing CI",
              headline: "Bash gh run view",
              meta: "Codex · api · main",
              state: "running",
              chip: "1m",
            },
            { title: "Idle 2", state: "idle" },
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
            body: "A click or `Space` opens what it concluded, the files it changed and what it committed; `⌘Y` opens the code. Click a line number to open it in your editor.",
          },
          {
            title: "Only this turn’s changes",
            body: "Files edited before or after the turn are left out. If another agent works in the same folder, or something could not be measured, Pulse says so.",
          },
          {
            title: "Nothing goes missing",
            body: "A result you have not seen stays when the agent quits, the terminal closes or the Mac restarts. Those you have seen stay searchable for 14 days.",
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
            body: "No. It only watches: it approves nothing, types nothing into a terminal and leaves your repository alone.",
            steps: [
              "When an agent waits, press `↩` and answer in its own terminal.",
              "Version 49 could answer Claude Code and send prompts. Later ones cannot, and take out what 49 had written into Claude’s settings the first time they start.",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "Why is an agent not turning red?",
            body: "Open Settings → Agents: each line says whether the agent is connected, when Pulse last heard from it, and whether it says when it waits.",
            steps: [
              "Codex and Cursor do not report waits; they show only running, done and failed.",
              "If it says “Connection needs an update”, click Update; hooks from an older Pulse may need it.",
              "Test, on the same page, checks that agents can reach Pulse.",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "How do I remove Pulse?",
            body: "Remove the hooks first, then quit Pulse and delete the app and its local folder.",
            steps: [
              "Update to version 51 first. Then in Settings → Agents choose Disconnect All, which removes only what Pulse added. If you installed the `pulse` command, remove it in Settings → General.",
              "Right-click the menu-bar icon and choose Quit Pulse.",
              "Drag `Pulse.app` to the Trash and delete `~/Library/Application Support/Pulse`.",
              "If Launch at Login was on, remove Pulse in System Settings → General → Login Items.",
            ],
            asOf: "v51.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Pulse",
    description:
      "支持八个编码 Agent 的 macOS 菜单栏状态灯：哪个做完了、出错了、在等你，一眼看清；读它的回复，看它这一轮改了什么，再一键回到终端。",
    eyebrow: "编码 Agent 菜单栏状态灯",
    headline: "哪个 Agent 做完了，哪个在等你",
    lead: "菜单栏里一枚灯，看住八个编码 Agent。读回复，看它改了什么，再一键回到终端。",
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
      stays: "提示词、回复和代码改动存在这台 Mac 上只有你能读的数据库里；看过的结果保留 14 天。",
    },
    releaseHighlights: {
      version: "v51.0.0",
      items: [
        "“断开”只去掉 Pulse 自己加的内容。50 及更早的版本会把你后来改的设置也一起还原，请先升级再断开。",
        "一轮的改动不再算上之前就改过的文件；测不全的时候，会直接写明。",
        "按 `↑` `↓` 可以一路走到看过的记录；`⌘F` 在代码里查找。",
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
              headline: "Vite 已升级，214 个测试全部通过。",
              meta: "OpenCode · web · main",
              changes: "+120 −34",
              state: "done",
              chip: "刚刚",
            },
            {
              title: "修好不稳定的测试",
              headline: "Bash swift test",
              meta: "Claude · storefront · fix/flaky-test",
              state: "running",
              chip: "刚刚",
            },
            {
              title: "查看失败的 CI",
              headline: "Bash gh run view",
              meta: "Codex · api · main",
              state: "running",
              chip: "1分钟",
            },
            { title: "空闲 2", state: "idle" },
          ],
        },
      ],
      footnotes: ["空格 查看", "↩ 去终端", "⌘D 验收"],
      lampSentence: "1 个结果待验收",
      scenes: [
        {
          lamp: "running",
          headerStatus: "3 个运行中",
          lampSentence: "3 个 Agent 运行中",
          rows: [
            {
              title: "修好不稳定的测试",
              headline: "Bash swift test",
              meta: "Claude · storefront · fix/flaky-test",
              state: "running",
              chip: "刚刚",
            },
            {
              title: "升级 Vite",
              headline: "Bash npm test",
              meta: "OpenCode · web · main",
              state: "running",
              chip: "刚刚",
            },
            {
              title: "查看失败的 CI",
              headline: "Bash gh run view",
              meta: "Codex · api · main",
              state: "running",
              chip: "1分钟",
            },
            { title: "空闲 2", state: "idle" },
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
              headline: "Vite 已升级，214 个测试全部通过。",
              meta: "OpenCode · web · main",
              changes: "+120 −34",
              state: "done",
              chip: "刚刚",
            },
            {
              title: "修好不稳定的测试",
              headline: "Bash swift test",
              meta: "Claude · storefront · fix/flaky-test",
              state: "running",
              chip: "刚刚",
            },
            {
              title: "查看失败的 CI",
              headline: "Bash gh run view",
              meta: "Codex · api · main",
              state: "running",
              chip: "1分钟",
            },
            { title: "空闲 2", state: "idle" },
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
              headline: "git push origin fix/flaky-test",
              wait: "请求权限 ·",
              meta: "Claude · storefront",
              state: "waiting",
              chip: "刚刚",
            },
            {
              title: "升级 Vite",
              headline: "Vite 已升级，214 个测试全部通过。",
              meta: "OpenCode · web · main",
              changes: "+120 −34",
              state: "done",
              chip: "3分钟",
            },
            {
              title: "查看失败的 CI",
              headline: "Bash gh run view",
              meta: "Codex · api · main",
              state: "running",
              chip: "1分钟",
            },
            { title: "空闲 2", state: "idle" },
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
            body: "单击或按 `Space`，先看结论，再看改了哪些文件、提交了什么；按 `⌘Y` 逐行看代码，点行号就在编辑器里打开。",
          },
          {
            title: "只算这一轮的改动",
            body: "之前改的、之后改的都不算。同一个目录里还有别的 Agent 在干活，或有改动测不到时，会直接写明。",
          },
          {
            title: "结果不会丢",
            body: "没看过的结果，退出 Agent、关掉终端、重启电脑都还在。看过的留 14 天，可以搜索。",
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
            body: "不会。它只看不动手：不替你批准，不往终端里打字，也不碰你的仓库。",
            steps: [
              "有 Agent 在等你时，按 `↩` 去它的终端里回应。",
              "49 版能回应 Claude Code、发送指令，之后的版本不能了；第一次启动时，会清掉 49 版写进 Claude 配置里的内容。",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "Agent 为什么没亮红灯？",
            body: "打开“设置 → Agent”，每一行都写着连上没有、最近一次活动是什么时候，以及它会不会说自己在等你。",
            steps: [
              "Codex 和 Cursor 不报告等待，只显示运行中、做完了和出错了。",
              "若某个 Agent 提示“连接要更新”，点一次“更新”；旧版 Pulse 装的 hook 可能需要更新。",
              "同一页的“测试”可以检查 Agent 能不能通知到 Pulse。",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "怎样卸载 Pulse？",
            body: "先断开所有 hook，再退出应用并删掉应用和本机数据目录。",
            steps: [
              "先升级到 51 版，再到“设置 → Agent”里选“全部断开”，它只去掉 Pulse 自己加的内容。装过 `pulse` 命令的话，再到“设置 → 通用”里移除。",
              "右键菜单栏图标，选“退出 Pulse”。",
              "把 `Pulse.app` 拖进废纸篓，再删除 `~/Library/Application Support/Pulse`。",
              "开过“登录时自动打开”的话，再到“系统设置 → 通用 → 登录项”里移除 Pulse。",
            ],
            asOf: "v51.0.0",
          },
        ],
      },
    ],
  },
});
