import { defineProduct } from "../schema";

export default defineProduct({
  slug: "readout",
  line: "agents",
  type: "mac",
  platforms: [{ id: "macos", min: "26" }],
  license: "MIT",
  firstOpen: { macos: "eachRelease" },
  repo: "hxddh/readout",
  icon: "/assets/icons/readout.webp",
  og: "/assets/og-readout.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "Readout",
    description:
      "A native, read-only Markdown reader for macOS, made for what AI agents write: it opens their new documents, follows them live and marks what changed since you last read.",
    eyebrow: "Markdown reader for macOS",
    headline: "Read your agents’ Markdown as it changes.",
    lead: "A reader for Apple silicon Macs that marks what changed and never edits the file.",
    summary: "Read an agent’s Markdown as it changes, with edits marked.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/readout/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/readout",
    },
    privacy: {
      network: "automatic",
      networkNote: "A weekly update check against GitHub Releases, which you can turn off in Settings.",
      stays: "On your Mac: rendering a document sends no network request.",
    },
    releaseHighlights: {
      version: "v8.0.0",
      written: "2026-12-25",
      items: [
        "It now needs an Apple silicon Mac. On an Intel Mac, stay on v7.0.0, the last version that runs there.",
        "Another document opens sooner, and diagrams are already drawn when you scroll to them.",
        "Code of more than 40 lines shows its first 20 and a button for the rest; code with an unread change stays open.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Readout",
      image: {
        src: "/assets/readout-live-en.webp",
        alt: "A plan open in Readout, with the outline on the left and task progress under the title.",
        width: 2512,
        height: 1346,
      },
      caption: "A plan: its outline on the left, tasks done under the title.",
      asOf: "v6.0.0",
    },
    showcases: [
      {
        src: "/assets/readout-changed-en.webp",
        width: 2512,
        height: 1346,
        asOf: "v6.0.0",
        alt: "An edited front matter block in a “Changes since you last read” box, with “in progress” struck through and “ready to ship” added.",
        title: "Marked until you read it.",
        body: "A bar in the margin marks the lines that changed; press D or click it to see which words.",
      },
      {
        src: "/assets/readout-tabs-en.webp",
        width: 2512,
        height: 1309,
        asOf: "v6.0.0",
        alt: "Three document tabs, two with a blue unread dot, above a plan.",
        title: "Everything waiting, in one place.",
        body: "A blue dot marks each tab with something new; N walks the changes, then on to the next.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Reading files as agents change them",
        items: [
          {
            title: "Your place holds",
            body: "Updates arrive block by block; at the end of the file, it follows like a terminal.",
          },
          {
            title: "Compare with the last commit",
            body: "From the View menu, marks what changed since the file’s last git commit; ⌘Z undoes it.",
          },
          {
            title: "Outline with progress",
            body: "The sidebar lists headings with the tasks done in each; a dot marks unread changes.",
          },
          {
            title: "GitHub-flavoured Markdown",
            body: "Tables, alerts, footnotes, highlighted code, KaTeX math and Mermaid.",
          },
          {
            title: "Quick Look in Finder",
            body: "Open Readout once from Applications, then select a Markdown file and press Space. Remote images never load there.",
          },
          {
            title: "Opens new documents",
            body: "A new Markdown file in an agent folder opens as a tab behind the one you are reading; your terminal keeps focus.",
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
            title: "Does it run on an Intel Mac?",
            body: "The current version does not open there. v7.0.0 is the last one for Intel Macs: it keeps working, but gets no more updates.",
            link: {
              label: "Get v7.0.0 for Intel",
              href: "https://github.com/hxddh/readout/releases/tag/v7.0.0",
            },
            asOf: "v8.0.0",
          },
          {
            title: "Can I open files from the terminal?",
            body: "Agents need no setup: the folders in Settings are enough. For a `readout` command in Terminal, link the script inside the app once, with `~/.local/bin` on your `PATH`.",
            steps: [
              "Link it: `mkdir -p ~/.local/bin && ln -sf /Applications/Readout.app/Contents/Resources/readout ~/.local/bin/readout`.",
              "`readout plan.md` opens a file; `readout plan.md#risks` opens it at a section.",
              "`readout ~/.claude/plans` opens the newest Markdown file in a folder.",
              "`readout -b plan.md` opens it as a tab behind the one you are reading, without switching apps.",
              "`readout --version` prints the version.",
            ],
          },
          {
            title: "Which folders does Readout watch?",
            body: "The Agent folders you add in Settings, and Claude Code’s `~/.claude/plans`, which is watched from the start, even before it exists. Using Codex? Add your project folder.",
            steps: [
              "Edits to files that were already there open nothing.",
              "When more than three new documents appear at once, only the newest opens.",
              "⌃⌥⌘R opens the newest one from anywhere; Settings can turn that global shortcut off, and it still works inside Readout.",
            ],
            asOf: "v8.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Readout",
    description:
      "为 AI Agent 写的文档打造的 macOS 原生只读 Markdown 阅读器：自动打开 Agent 新建的文档，跟随写入实时更新，标出自你上次阅读以来哪里变了。",
    eyebrow: "macOS Markdown 阅读器",
    headline: "Agent 改到哪，你就读到哪",
    lead: "Apple 芯片 Mac 上的 Markdown 阅读器：标出改动，从不修改文件。",
    summary: "边写边读 Agent 的 Markdown，改过的地方都标出来。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/readout/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/readout",
    },
    privacy: {
      network: "automatic",
      networkNote: "每周一次 GitHub Releases 更新检查，可在设置中关闭。",
      stays: "在本机：渲染文档时不发出任何网络请求。",
    },
    releaseHighlights: {
      version: "v8.0.0",
      items: [
        "现在只支持 Apple 芯片的 Mac。Intel Mac 请留在 v7.0.0，那是最后一个能用的版本。",
        "打开下一份文档更快；滚动到图表时，图已经画好了。",
        "超过 40 行的代码先显示前 20 行，其余点按钮展开；有未读改动的代码不折叠。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Readout",
      image: {
        src: "/assets/readout-live-zh.webp",
        alt: "中文界面的中文计划，中英混排，包含提示、任务列表和表格。",
        width: 2512,
        height: 1346,
      },
      caption: "一份计划：左边是大纲，标题下是任务完成了多少。",
      asOf: "v6.0.0",
    },
    showcases: [
      {
        src: "/assets/readout-changed-en.webp",
        width: 2512,
        height: 1346,
        asOf: "v6.0.0",
        alt: "“Changes since you last read”框里被修改的 front matter：in progress 被划掉，改为 ready to ship。",
        title: "改动标着，读过才消",
        body: "改过的行在页边有细线；按 D 或点一下细线，就能看到改了哪几个词。",
        caption: "界面为英文。",
      },
      {
        src: "/assets/readout-tabs-en.webp",
        width: 2512,
        height: 1309,
        asOf: "v6.0.0",
        alt: "三个文档标签页，其中两个带蓝色未读圆点，下面是计划正文。",
        title: "所有待读文档，一眼可见",
        body: "有新内容的标签页带蓝点；按 N 逐处看改动，看完跳到下一份。",
        caption: "界面为英文。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "边改边读",
        items: [
          { title: "读到哪停在哪", body: "按段落增量更新；读到末尾时，像终端一样跟着走。" },
          { title: "与上次提交比较", body: "“显示 ▸ 与上次提交比较”标出提交之后的改动，⌘Z 可撤销。" },
          { title: "带进度的大纲", body: "标题旁显示任务完成数，有未读变更的章节标出圆点。" },
          { title: "GitHub 风格 Markdown", body: "表格、提示块、脚注、代码高亮、KaTeX 公式和 Mermaid 图表。" },
          {
            title: "访达里按空格预览",
            body: "先从“应用程序”打开过一次 Readout，再选中 Markdown 文件按空格；预览从不加载远程图片。",
          },
          {
            title: "自动打开新文档",
            body: "Agent 文件夹里新建的 Markdown 作为标签页排在正在阅读的文档之后打开，终端保持焦点。",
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
            title: "Intel Mac 能用吗？",
            body: "当前版本在 Intel Mac 上打不开。v7.0.0 是最后一个支持 Intel 的版本，可以一直用，但不再更新。",
            link: {
              label: "下载 Intel 可用的 v7.0.0",
              href: "https://github.com/hxddh/readout/releases/tag/v7.0.0",
            },
            asOf: "v8.0.0",
          },
          {
            title: "能从终端打开文件吗？",
            body: "配合 Agent 使用无需任何配置，设置里的文件夹就够了。想在终端里用 `readout` 命令，把 App 里自带的脚本链接出来一次即可，`~/.local/bin` 需要在 `PATH` 中。",
            steps: [
              "先建目录：`mkdir -p ~/.local/bin`；再链接：`ln -sf /Applications/Readout.app/Contents/Resources/readout ~/.local/bin/readout`。",
              "`readout plan.md` 打开文件，`readout plan.md#风险` 打开并跳到对应章节。",
              "`readout ~/.claude/plans` 打开文件夹中最新的 Markdown 文件。",
              "`readout -b plan.md` 在后台打开，作为标签页排在正在阅读的文档之后，不切换应用。",
              "`readout --version` 显示版本号。",
            ],
          },
          {
            title: "Readout 会监视哪些文件夹？",
            body: "在设置里添加的“Agent 文件夹”，以及 Claude Code 的 `~/.claude/plans`：它从一开始就被监视，即使还不存在。用 Codex 的话，在设置里添加项目文件夹即可。",
            steps: [
              "修改已有文件不会打开任何文档。",
              "同时出现超过三个新文档时，只打开最新的一个。",
              "在任何地方按 ⌃⌥⌘R 可打开最新的一个；全局快捷键可以在设置里关闭，在 Readout 里仍然可用。",
            ],
            asOf: "v8.0.0",
          },
        ],
      },
    ],
  },
});
