import { defineProduct } from "../schema";

// Pictures: the app's UI harness at 58.0.0 (scripts/captures/pagewise.mjs).
// The hero asks from the bar, and shows the scripted answer beside page 1 with
// one citation pointed at; the showcase is a search. The chart's
// numbers are the 200 MB scenario of the app's own probe (scripts/perf-probe.mjs)
// at 55.0.0: medians of five runs, beside the same build made to read whole
// files; memory is the renderer process's own (RssAnon).
export default defineProduct({
  slug: "pagewise",
  line: "everyday",
  type: "desktop",
  platforms: [{ id: "macos", intel: false }, { id: "windows" }, { id: "linux" }],
  license: "MIT",
  firstOpen: { macos: "eachRelease" },
  repo: "hxddh/pagewise",
  featured: {
    order: 5,
    frame: "document",
    image: {
      en: {
        src: "/assets/pagewise-answer-en.webp",
        width: 2400,
        height: 1862,
        asOf: "v60.0.0",
        caption: "Illustration",
      },
      zh: { src: "/assets/pagewise-answer-zh.webp", width: 2400, height: 1862, asOf: "v60.0.0", caption: "示意图" },
    },
  },
  icon: "/assets/icons/pagewise.webp",
  og: "/assets/og-pagewise.png",
  schema: {
    category: "BusinessApplication",
  },
  sectionIndex: true,
  en: {
    title: "PageWise",
    description:
      "Read and annotate PDFs on your desktop, ask questions, and check each citation, figure and contradiction on the original page, scanned pages included.",
    eyebrow: "PDF questions, with pages",
    headline: "Ask a PDF, then check each answer on its page.",
    lead: "Every citation is marked “verified”, “check the page” or “not found”. Scans are read on your computer, and large PDFs open quickly.",
    summary: "Ask a PDF, and follow each citation to its page.",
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
      stays: "Files, chats, marks, recognised text and API keys stay on your computer. No telemetry.",
    },
    releaseHighlights: {
      version: "v60.0.0",
      written: "2027-01-01",
      items: [
        "At the window’s usual size the page moves over when an answer opens, so the two stand side by side. Close the answer, and the page is back.",
        "Click a mark for its colours, note, Ask, Copy and Delete. Deleting has an Undo.",
        "Open a copy while the original’s drive is away, and your marks, record, conversation and place are all there.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "PageWise",
      image: {
        src: "/assets/pagewise-analysis.webp",
        alt: "PageWise with a two-page equipment agreement on the left and the answer to “What are we buying, and for how much?” beside it. A card on the second citation says “Verified — Wording found on page 1”, and $320,000 is highlighted in the page’s table",
        width: 2560,
        height: 1600,
      },
      caption: "Illustration: a sample agreement and a scripted answer, checked against the page.",
      asOf: "v60.0.0",
    },
    showcases: [
      {
        src: "/assets/pagewise-search-en.webp",
        width: 2560,
        height: 1600,
        alt: "PageWise searching the agreement for “warranty”: “This document, 5 matches”, the passages grouped by page, over the page",
        title: "Search the whole document",
        body: "Every match names its page; search runs on your computer, with no model.",
        caption: "The sample agreement that comes with PageWise.",
        asOf: "v60.0.0",
      },
      {
        kind: "chart",
        title: "A 200 MB scan, a quarter of the memory",
        body: "PDFs of 24 MB or more are read piece by piece as you turn pages, never loaded whole, so the first page also shows sooner.",
        caption: "Medians from PageWise’s own speed test, on Linux; lower is better.",
        asOf: "v55.0.0",
        chart: {
          groups: [
            {
              label: "200 MB scanned PDF · first page",
              rows: [
                { label: "Byte-range", seconds: 0.48, display: "0.48 s", fast: true },
                { label: "Whole-file", seconds: 0.74, display: "0.74 s" },
              ],
              resources: {
                title: "Memory on the 200 MB scan",
                rows: [
                  {
                    label: "Byte-range",
                    fast: true,
                    values: [
                      { value: "129 MB", label: "memory in use" },
                      { value: "0.48 s", label: "first page" },
                      { value: "On demand", label: "file reads" },
                    ],
                  },
                  {
                    label: "Whole-file",
                    values: [
                      { value: "483 MB", label: "memory in use" },
                      { value: "0.74 s", label: "first page" },
                      { value: "Full load", label: "file reads" },
                    ],
                  },
                ],
                note: "PDFs of 24 MB or more read only the byte ranges needed for the pages you view.",
              },
            },
          ],
        },
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Verified citations, large files and exports",
        items: [
          {
            title: "Citations checked against the page",
            body: "Quotes, figures, units, dates and “shall not” read as “may” are all checked on the page. Where one fails, the model re-reads the page and corrects it once.",
          },
          {
            title: "Checklists that pick up again",
            body: "Run a built-in checklist or your own and see how far it is (`5/8 items`). After a break, it runs only what is left.",
          },
          {
            title: "Scanned pages, searchable locally",
            body: "Text is recognised on your computer and laid over the scan, so you can select, highlight and search it offline.",
          },
          {
            title: "Tables and reports to keep",
            body: "Tables export to CSV with their page numbers. Reports save as Markdown and highlights as a PDF, where you choose.",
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
            body: "Not to read, annotate or search. Questions need a model.",
            steps: [
              "Connect OpenAI, DeepSeek, OpenRouter or any OpenAI-compatible service on one screen. PageWise tries it on a question and a picture before saving.",
              "Or use Ollama on your machine.",
              "A key goes only to the service it was entered for. It is kept in the system’s credential store, or on macOS in a file only you can read.",
            ],
            asOf: "v60.0.0",
          },
          {
            title: "Can it miss something?",
            body: "Yes. Each answer can read only so many pages, so not finding something does not mean it is not there.",
            steps: [
              "In the background, PageWise reads at most 50 pages that have no text; the rest are read when needed, or all at once with “Read pages with no text”.",
              "A single question recognises up to 10 scanned pages by default, and a sentence stating something is absent ends with a “not in the document” mark.",
            ],
            asOf: "v60.0.0",
          },
          {
            title: "Can a found citation still be wrong?",
            body: "Yes. PageWise checks that the quoted words are on the page and not struck out, that figures, units and dates match, and catches unconditional reversals such as “shall not” vs “may”. Subtler mistakes can still pass.",
            steps: [
              "The Quick tasks model then reads up to 40 cited sentences again. In its test with Qwen 2.5 7B, 20 of 240 wrong ones got through and 12 of 248 right ones were marked.",
              "When a quote does not hold, the assistant gets one extra step in the same answer to re-read the page and correct the sentence.",
              "It also checks for conditions left out, such as “in every case” where the page says “only if”. It does not catch every one.",
              "Text read from a scan can be misread, so a citation on a scanned page may say “check the page”.",
            ],
            asOf: "v60.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "PageWise",
    description: "在桌面上读 PDF、做批注、向它提问。回答里的引文和数字都对照原页核对，扫描件也行。",
    eyebrow: "PDF 问答，附页码",
    headline: "向 PDF 提问，再到原页核对回答",
    lead: "每条引用都对照原页，标上“已核对”、“请看原页”或“未找到”。扫描件在本机识别，大文件也能很快打开。",
    summary: "向 PDF 提问，顺着引用回到原页核对。",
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
      stays: "文件、对话、批注、识别出的文字和 API 密钥都在你的电脑上。没有遥测。",
    },
    releaseHighlights: {
      version: "v60.0.0",
      items: [
        "窗口是平常大小时，打开回答，页面会自己让出位置，两边并排看；关掉回答，页面回到原样。",
        "点一下批注，就能换颜色、写笔记、提问、复制或删除；删错了可以撤销。",
        "原文件所在的硬盘没接上时，打开一份副本，批注、记录、对话和读到的位置都在。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "PageWise",
      image: {
        src: "/assets/pagewise-analysis-zh.webp",
        alt: "PageWise 左边是一份两页的设备采购与服务协议，右边是“买了什么，一共多少钱？”的回答。第二条引用上的卡片写着“已核对 — 原文在第 1 页找到”，左边表格里的 2,240,000 元同时亮起",
        width: 2560,
        height: 1600,
      },
      caption: "示意图：示例协议与预设的回答，引用已与原文核对。",
      asOf: "v60.0.0",
    },
    showcases: [
      {
        src: "/assets/pagewise-search-zh.webp",
        width: 2560,
        height: 1600,
        alt: "PageWise 在协议里搜索“违约金”：显示“本文档 5 处匹配”，每段摘录标明第 2 页并高亮词语，旁边是文档第一页",
        title: "整份文档都能搜",
        body: "每处匹配都标明页码；搜索在本机进行，不需要模型。",
        caption: "示例协议，内容为虚构。",
        asOf: "v60.0.0",
      },
      {
        kind: "chart",
        title: "打开 200 MB 扫描件，内存只用约四分之一",
        body: "24 MB 以上的 PDF 翻到哪里读到哪里，不整份载入，第一页也出来得更快。",
        caption: "PageWise 自带的速度测试，在 Linux 上多次运行取中位数；越短越好。",
        asOf: "v55.0.0",
        chart: {
          groups: [
            {
              label: "200 MB 扫描件 · 首屏耗时",
              rows: [
                { label: "按需分块", seconds: 0.48, display: "0.48 s", fast: true },
                { label: "整份载入", seconds: 0.74, display: "0.74 s" },
              ],
              resources: {
                title: "200 MB 扫描件内存占用",
                rows: [
                  {
                    label: "按需分块",
                    fast: true,
                    values: [
                      { value: "129 MB", label: "页面进程内存" },
                      { value: "0.48 s", label: "首屏绘制" },
                      { value: "按字节范围", label: "读取方式" },
                    ],
                  },
                  {
                    label: "整份载入",
                    values: [
                      { value: "483 MB", label: "页面进程内存" },
                      { value: "0.74 s", label: "首屏绘制" },
                      { value: "一次性全读", label: "读取方式" },
                    ],
                  },
                ],
                note: "24 MB 以上的 PDF 只按需读取当前翻到页面所需的字节范围。",
              },
            },
          ],
        },
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "核对引用、大文档与导出",
        items: [
          {
            title: "引用与矛盾逐条核对原页",
            body: "引文、数字、单位和年份，以及“不得”有没有说成“可以”，都对照原页查。对不上的，让模型重读那一页，改一次。",
          },
          {
            title: "核查清单，中断了接着做",
            body: "用内置的或你自己的清单逐项核查，随时看到做到哪了，比如“5/8 项”。中断之后，只补没做完的。",
          },
          {
            title: "扫描件也能选字和搜索",
            body: "文字在本机识别，铺在扫描页上，可以选中、批注和搜索，不用联网。",
          },
          {
            title: "带得走的表格和报告",
            body: "核对过的表格连同页码导出成 CSV；报告和带批注的 PDF，存到你选的地方。",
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
            title: "需要 API 密钥吗？",
            body: "阅读、批注和搜索不需要。提问需要模型。",
            steps: [
              "OpenAI、DeepSeek、OpenRouter 或兼容的服务，在一个页面里接好；保存之前，会先试问答和识图能不能用。",
              "也可以直接使用本机的 Ollama。",
              "密钥只用于它对应的服务地址，存在 Windows 凭据管理器或 Linux Secret Service 里，macOS 上是一个只有你能读的文件。系统不让存时，只留到应用关闭。",
            ],
            asOf: "v60.0.0",
          },
          {
            title: "会漏掉内容吗？",
            body: "会。每次回答能读多少页、走多少步都有上限，所以没搜到，不等于文档里没有。",
            steps: [
              "后台最多识别 50 页没有文字的扫描页，其余用到时再识别，也可以点“识别无文字页面”一次做完。",
              "一次提问默认最多识别 10 页。说文档里没有某件事的句子，末尾会标“文档未提及”。",
            ],
            asOf: "v60.0.0",
          },
          {
            title: "找到原文的引用还会错吗？",
            body: "会。PageWise 会查引文在不在那一页、有没有被划掉，数字、单位和年份对不对，以及“不得”有没有说成“可以”。更隐蔽的错仍可能漏过。",
            steps: [
              "回答写完后，快速任务模型把带引用的句子对照原文再读一遍，最多 40 句。用 Qwen 2.5 7B 自测时，240 句错的漏掉 20 句，248 句对的误标 12 句。",
              "引文对不上时，助手会在同一条回答里多走一步，重读那一页后改写这句话。",
              "回答漏掉前提条件时也会查，比如原文是“仅在某种情况下”，回答说成“一律”；但不是每一处都查得出来。",
              "扫描页识别出来的文字可能有误读，这类引用会标为“请看原页”。",
            ],
            asOf: "v60.0.0",
          },
        ],
      },
    ],
  },
});
