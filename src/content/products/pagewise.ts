import { defineProduct } from "../schema";

// Pictures: the app's UI harness at 25.0.0. The hero closes the assistant
// panel, asks from the margin bar, and shows the scripted answer's three
// cards beside page 1; the search showcase was captured at 24.0.0.
export default defineProduct({
  slug: "pagewise",
  line: "everyday",
  type: "desktop",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
  license: "MIT",
  firstOpen: { macos: "eachRelease" },
  repo: "hxddh/pagewise",
  icon: "/assets/icons/pagewise.webp",
  og: "/assets/og-pagewise.png",
  schema: {
    category: "BusinessApplication",
  },
  sectionIndex: true,
  en: {
    title: "PageWise",
    description:
      "Read and annotate PDFs on your desktop, ask questions, and check each citation and its numbers on the page, scanned pages included.",
    eyebrow: "PDF questions, with pages",
    headline: "Ask a PDF, then check each answer on its page.",
    lead: "Each citation in an answer is marked “verified”, “check the page” or “not found”, so you know which to open. Scanned pages work too, read on your computer.",
    summary: "Ask a PDF a question and follow each citation to its page.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/pagewise/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/pagewise",
    },
    privacy: {
      network: "onRequest",
      networkNote: "When you ask a question, extracted text goes to the model you configure, or Ollama.",
      stays:
        "Files, chats, marks and scan text on your machine; API keys in the system credential store or an owner-only local file; no telemetry.",
    },
    releaseHighlights: {
      version: "v45.0.0",
      written: "2026-12-14",
      items: [
        "A document’s first page and its selectable text appear sooner, and switching documents shows the new one’s first page at once instead of waiting until it has been read.",
        "It behaves more like a desktop app: the system font and accent colour, system alerts for confirmations, no web-page menu on right-click, and on macOS Find under Edit and a Help menu that searches every command.",
        "Appearance is now Light, Dark or System, with the page tone (White, Warm or Dim) a separate setting under Reading; each answer has a single row beneath it, with the model and token counts in its “…” menu.",
        "The assistant can zoom, open the outline or thumbnails, leave violet marks of its own that one button clears, run your saved checklists when you ask, and read what you write in About you (Settings → Models) before every answer.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "PageWise",
      frame: "wide",
      image: {
        src: "/assets/pagewise-analysis.webp",
        alt: "PageWise with the assistant panel closed: a question asked from the small bar at the foot of the page, and three answer cards in the page margin beside page 1, each marked Verified.",
        width: 2560,
        height: 1600,
      },
      caption: "Illustration: answers in the margin beside page 1, each marked verified.",
      asOf: "v25.0.0",
    },
    showcases: [
      {
        src: "/assets/pagewise-search-en.webp",
        width: 2048,
        height: 1536,
        alt: "PageWise searching a PDF for “byte miss ratio”: “This document, 4 matches”, each snippet labelled with its page, p. 1, p. 1 and p. 2, over the dimmed page",
        title: "Search the whole document.",
        body: "Every match names its page; search runs on your computer, with no model.",
        caption: "A sample PDF; the paper is fictional.",
        asOf: "v24.0.0",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Reading, asking and exporting",
        items: [
          {
            title: "Ask or select",
            body: "Type a question, or select text or drag a box and ask about that; PageWise reads the relevant pages.",
          },
          { title: "Follow a citation", body: "Click a citation and its quoted words light up on the page." },
          {
            title: "Selectable scanned pages",
            body: "Recognised text lies over each scan, so you can select, mark and ask.",
          },
          {
            title: "Cited tables",
            body: "Each cell has a checked citation; export the table as CSV with its sources.",
          },
          {
            title: "A highlighted PDF copy",
            body: "Export a copy with findings and your marks written in as highlights.",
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
            title: "Do I need an API key?",
            body: "Not to read. Questions need a model.",
            steps: [
              "Use a key for OpenAI, DeepSeek, OpenRouter, or another OpenAI-compatible service.",
              "Or use Ollama on your machine.",
              "A question typed before you connect a model is kept and sent once you do.",
            ],
            asOf: "v45.0.0",
          },
          {
            title: "Can it miss something?",
            body: "Yes. Each answer reads within a token and step budget, so a search miss does not mean the document contains no relevant information.",
            steps: [
              "In the background, PageWise reads at most 50 pages that have no text.",
              "The rest are read when needed, or all at once with “Read pages with no text”.",
            ],
            asOf: "v45.0.0",
          },
          {
            title: "Can a found citation still be wrong?",
            body: "Yes. PageWise checks that the quoted words are on the page and not struck out, that the sentence’s figures, units and dates are in the passage, and a few reversed meanings, such as “may” against “shall not”; other mistakes are not checked.",
            steps: [
              "When a quote does not hold, the assistant gets one more step in the same answer to read the page and correct the sentence.",
              "A prohibition with an exception, such as “without consent”, is not judged, so a claim that leaves the exception out can pass.",
              "Text read from a scan can be misread, so a citation on a scanned page may say “check the page”.",
            ],
            asOf: "v45.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "PageWise",
    description: "在桌面阅读和批注 PDF，围绕文档提问，逐条对照原页核对引用和其中的数字，扫描页也不例外。",
    eyebrow: "PDF 问答，附页码",
    headline: "向 PDF 提问，再到原页核对回答",
    lead: "回答里的每条引用都标为“已核对”、“请看原页”或“未找到”，你知道该点开哪几条。扫描页也能用，在本机识别。",
    summary: "向 PDF 提问，顺着每条引用回到原页。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/pagewise/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/pagewise",
    },
    privacy: {
      network: "onRequest",
      networkNote: "提问时，提取的文本发给你配置的模型或本机 Ollama。",
      stays: "文件、会话、批注和识别出的文字都在本机；API 密钥存在系统凭据库或只有本人可读的本地文件里；没有遥测。",
    },
    releaseHighlights: {
      version: "v45.0.0",
      items: [
        "文档的第一页和可选中的文字出现得更快；切换文档时，新文档的第一页立刻显示，不用等它整份读完。",
        "用起来更像桌面应用：系统字体和系统强调色，确认改用系统弹窗，右键不再弹出网页菜单；macOS 上 Find 归到 Edit 菜单下，新的 Help 菜单能搜索所有命令。",
        "“外观”改为浅色、深色或跟随系统，页面色调（白、米、暗）在“阅读”里单独设置；每条回答下只留一行操作，模型和 token 用量收进“…”菜单。",
        "助手能缩放页面、打开大纲或缩略图，在页面上留下自己的紫色标记（一键清除），按你的要求运行存过的核查清单，并在每次回答前读你在“设置 › 模型 › 关于你”里写的话。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "PageWise",
      frame: "wide",
      image: {
        src: "/assets/pagewise-analysis.webp",
        alt: "PageWise 收起助手面板后：在页面底部的小输入条里提问，三张回答卡片显示在第 1 页旁的页边，均标为已核对（界面为英文）。",
        width: 2560,
        height: 1600,
      },
      caption: "示意图：第 1 页旁页边的回答卡片，都标为已核对；界面为英文。",
      asOf: "v25.0.0",
    },
    showcases: [
      {
        src: "/assets/pagewise-search-zh.webp",
        width: 2048,
        height: 1536,
        alt: "PageWise 在 PDF 中搜索“违约金”：显示“本文档 9 处匹配”，每段摘录都标明页码（第 2 页、第 3 页），背后是调暗的页面",
        title: "整份文档都能搜",
        body: "每处匹配都标明页码；搜索在本机进行，不需要模型。",
        caption: "示例 PDF，内容为虚构。",
        asOf: "v24.0.0",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "阅读、提问和导出",
        items: [
          { title: "提问或选中", body: "输入问题，或选中文字、框选一块区域再问；PageWise 会读取相关页面。" },
          { title: "顺着引用看", body: "点开引用，原页上被引用的原文会高亮。" },
          { title: "扫描页也能选中", body: "识别出的文字铺在扫描页上，可以选中、批注和提问。" },
          { title: "带引用的表格", body: "每格都有引用，可连同来源导出 CSV。" },
          { title: "带高亮的 PDF 副本", body: "从“导出…”生成一份副本，结论和你的批注都写成高亮。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        nav: "常见问题",
        label: "常见问题",
        items: [
          {
            title: "需要 API 密钥吗？",
            body: "阅读不需要。提问需要模型。",
            steps: [
              "OpenAI、DeepSeek、OpenRouter 或其他兼容 OpenAI 的服务，需要密钥。",
              "也可以用本机的 Ollama。",
              "连接模型之前输入的问题会保留，连接后自动发出。",
            ],
            asOf: "v45.0.0",
          },
          {
            title: "会漏掉内容吗？",
            body: "可能。每次回答的读取受 token 和步数预算限制，搜索未命中不等于文档没有相关内容。",
            steps: ["后台最多读取 50 个没有文字的页。", "其余的按需读取，也可以用“读取没有文字的页”一次读完。"],
            asOf: "v45.0.0",
          },
          {
            title: "找到原文的引用还会错吗？",
            body: "会。PageWise 核对引文原话是否在页面上、是否被删除线划掉，句中的数字、单位和日期是否在原文段落里，以及少数意思相反的说法（比如“不得”和“可以”）；其他错误不检查。",
            steps: [
              "引文对不上时，助手会在同一个回答里多走一步，重读该页并改正那句话。",
              "带例外或条件的禁止条款（比如“未经同意不得转让”）不做判断，漏掉例外的说法可能照样过关。",
              "扫描页识别出的文字可能有误，所以扫描页上的引用可能显示“请看原页”。",
            ],
            asOf: "v45.0.0",
          },
        ],
      },
    ],
  },
});
