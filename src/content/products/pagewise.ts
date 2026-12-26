import { defineProduct } from "../schema";

// Pictures: the app's UI harness at 25.0.0. The hero closes the assistant
// panel, asks from the margin bar, and shows the scripted answer's three
// cards beside page 1; the search showcase was captured at 24.0.0, and the
// opening-probe chart showcase records the measured numbers from v45–v46.
export default defineProduct({
  slug: "pagewise",
  line: "everyday",
  type: "desktop",
  platforms: [{ id: "macos", intel: false }, { id: "windows" }, { id: "linux" }],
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
      "Read and annotate PDFs on your desktop, ask questions, and check each citation, figure and contradiction on the original page, scanned pages included.",
    eyebrow: "PDF questions, with pages",
    headline: "Ask a PDF, then check each answer on its page.",
    lead: "Every citation is marked “verified”, “check the page” or “not found”. Scanned pages are recognised locally, and large PDFs open by range.",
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
        "Files, chats, marks and OCR text stay on your machine; API keys live in the system credential store or session memory; no telemetry.",
    },
    releaseHighlights: {
      version: "v52.0.0",
      written: "2026-12-25",
      items: [
        "Selecting text keeps to the nearest line through margins, gaps and columns, and one click anywhere opens a highlight.",
        "A “PDF with evidence” that comes back with someone’s changes is merged with yours, and old conversations are no longer deleted.",
        "Follow-ups remember the page and words you asked about; “Mark every deadline” marks them all, with one undo.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "PageWise",
      image: {
        src: "/assets/pagewise-analysis.webp",
        alt: "PageWise reading a two-page equipment agreement with the assistant panel closed: two answers as notes in the margin, one beside the scope and one beside the $320,000 total, each marked Verified, and the small bar for questions at the foot of the page.",
        width: 2560,
        height: 1600,
      },
      caption: "Illustration: a sample agreement and a scripted answer, checked against the page.",
      asOf: "v51.0.0",
    },
    showcases: [
      {
        src: "/assets/pagewise-search-en.webp",
        width: 2560,
        height: 1600,
        alt: "PageWise searching the agreement for “warranty”: “This document, 5 matches”, the passages grouped by page, over the page",
        title: "Search the whole document.",
        body: "Every match names its page; search runs on your computer, with no model.",
        caption: "The sample agreement that comes with PageWise.",
        asOf: "v51.0.0",
      },
      {
        kind: "chart",
        title: "0.55 s and 16 MB on a 200 MB scan",
        body: "Large PDFs (24 MB and up) read by byte range instead of loading the whole file, and a shared PDF worker paints regular documents sooner.",
        caption: "Measured in PageWise’s own opening probes; lower is better.",
        asOf: "v46.0.0",
        chart: {
          groups: [
            {
              label: "200 MB scanned PDF · first page",
              rows: [
                { label: "Byte-range", seconds: 0.55, display: "0.55 s", fast: true },
                { label: "Whole-file", seconds: 1.0, display: "1.00 s" },
              ],
              resources: {
                title: "Memory on the 200 MB scan",
                rows: [
                  {
                    label: "Byte-range",
                    fast: true,
                    values: [
                      { value: "16 MB", label: "page memory" },
                      { value: "0.55 s", label: "first page" },
                      { value: "On demand", label: "file reads" },
                    ],
                  },
                  {
                    label: "Whole-file",
                    values: [
                      { value: "215 MB", label: "page memory" },
                      { value: "1.00 s", label: "first page" },
                      { value: "Full load", label: "file reads" },
                    ],
                  },
                ],
                note: "PDFs of 24 MB or more read only the byte ranges needed for the pages you view.",
              },
            },
            {
              label: "Regular PDF · shared worker vs before",
              rows: [
                { label: "Page · now", seconds: 0.18, display: "0.18 s", fast: true },
                { label: "Page · prev", seconds: 0.49, display: "0.49 s" },
                { label: "Text · now", seconds: 0.285, display: "0.29 s", fast: true },
                { label: "Text · prev", seconds: 0.58, display: "0.58 s" },
              ],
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
            body: "Verifies quotes, figures, units, dates and reversed prohibitions on the page, giving the model one pass to fix mismatches.",
          },
          {
            title: "200 MB PDFs without waiting",
            body: "Files over 24 MB read by byte range (0.55 s and 16 MB on a 200 MB scan) so page one paints right away.",
          },
          {
            title: "Resumable review checklists",
            body: "Run built-in or saved checklists, track progress (`5/8 items`) and resume only unfinished items.",
          },
          {
            title: "Scanned pages, searchable locally",
            body: "Local OCR lays selectable text over each scan for offline highlighting and full-document search.",
          },
          {
            title: "Cited tables and controlled exports",
            body: "Export cited tables to CSV, or save Markdown reports and highlighted PDFs via your own save dialog.",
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
              "Connect OpenAI, DeepSeek, OpenRouter or any OpenAI-compatible service on one setup screen; PageWise tests the answer and vision roles before saving.",
              "Or use Ollama on your machine.",
              "Keys are bound to each connection’s origin and stored in Windows Credential Manager or the Linux Secret Service, or an owner-only file on macOS (kept in session memory only if the store refuses).",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "Can it miss something?",
            body: "Yes. Each answer reads within a token and step budget, so a search miss does not mean the document contains no relevant information.",
            steps: [
              "In the background, PageWise reads at most 50 pages that have no text; the rest are read when needed, or all at once with “Read pages with no text”.",
              "A single question recognises up to 10 scanned pages by default, and a sentence stating something is absent ends with a “not in the document” mark.",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "Can a found citation still be wrong?",
            body: "Yes. PageWise checks that the quoted words are on the page and not struck out, that figures, units and dates match, and catches unconditional reversals such as “shall not” vs “may”. Subtler mistakes can still pass.",
            steps: [
              "The Quick tasks model then reads each cited sentence again. In its test with Qwen 2.5 7B, 20 of 240 wrong ones got through and 12 of 248 right ones were marked.",
              "When a quote does not hold, the assistant gets one extra step in the same answer to re-read the page and correct the sentence.",
              "A prohibition with an exception, such as “without consent”, is intentionally left unjudged to avoid false alarms, so leaving out a condition can still pass.",
              "Text read from a scan can be misread, so a citation on a scanned page may say “check the page”.",
            ],
            asOf: "v52.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "PageWise",
    description: "在桌面阅读和批注 PDF，围绕文档提问，逐条对照原页核对引用、数字与矛盾陈述，扫描页和大文档也不例外。",
    eyebrow: "PDF 问答，附页码",
    headline: "向 PDF 提问，再到原页核对回答",
    lead: "每条引用都会对照原页标为“已核对”、“请看原页”或“未找到”，扫描页在本机识别，大文档按需分块加载。",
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
      stays: "文件、会话、批注与识别文字都在本机；API 密钥存在系统凭据库或当前会话内存；没有遥测。",
    },
    releaseHighlights: {
      version: "v52.0.0",
      items: [
        "选字时跟着手走：拖过页边、空隙或另一栏，都贴着最近的一行；点高亮的任何一处都能打开它。",
        "带批注的 PDF 被别人改过再传回来，会与你的内容合并；旧对话也不再被删除。",
        "追问时记得你刚才问的是哪一页、哪几个字；说一句“标出每个截止日期”就全部标好，撤销一次全部收回。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "PageWise",
      image: {
        src: "/assets/pagewise-analysis-zh.webp",
        alt: "PageWise 打开一份两页的设备采购与服务协议，助手面板已收起：两条回答写在页边，分别对着供货范围和 2,240,000 元总价，均标为已核对；页面底部是提问的小输入条。",
        width: 2560,
        height: 1600,
      },
      caption: "示意图：示例协议与预设的回答，引用已与原文核对。",
      asOf: "v51.0.0",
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
        asOf: "v51.0.0",
      },
      {
        kind: "chart",
        title: "200 MB 扫描件 0.55 秒开首屏",
        body: "24 MB 以上的大 PDF 按需分块读取而不整份载入，共享的 PDF worker 也让常规文档更快出字。",
        caption: "取自 PageWise 自身的打开速度实测；越短越好。",
        asOf: "v46.0.0",
        chart: {
          groups: [
            {
              label: "200 MB 扫描件 · 首屏耗时",
              rows: [
                { label: "按需分块", seconds: 0.55, display: "0.55 s", fast: true },
                { label: "整份载入", seconds: 1.0, display: "1.00 s" },
              ],
              resources: {
                title: "200 MB 扫描件内存占用",
                rows: [
                  {
                    label: "按需分块",
                    fast: true,
                    values: [
                      { value: "16 MB", label: "页面内存" },
                      { value: "0.55 s", label: "首屏绘制" },
                      { value: "按字节范围", label: "读取方式" },
                    ],
                  },
                  {
                    label: "整份载入",
                    values: [
                      { value: "215 MB", label: "页面内存" },
                      { value: "1.00 s", label: "首屏绘制" },
                      { value: "一次性全读", label: "读取方式" },
                    ],
                  },
                ],
                note: "24 MB 以上的 PDF 只按需读取当前翻到页面所需的字节范围。",
              },
            },
            {
              label: "常规 PDF · 共享 worker 对比",
              rows: [
                { label: "首屏 · 现版", seconds: 0.18, display: "0.18 s", fast: true },
                { label: "首屏 · 此前", seconds: 0.49, display: "0.49 s" },
                { label: "文字 · 现版", seconds: 0.285, display: "0.29 s", fast: true },
                { label: "文字 · 此前", seconds: 0.58, display: "0.58 s" },
              ],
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
            body: "核对原页引文、数字、单位、年份与“不得/可以”反转；对不上时自动给模型一次重读改写。",
          },
          {
            title: "200 MB 大文档不必干等",
            body: "24 MB 以上 PDF 按字节范围读取（200 MB 扫描件首屏 0.55 秒、仅占 16 MB），切换文档即画首页。",
          },
          {
            title: "核查清单支持断点续跑",
            body: "运行内置或自定义核查清单，追踪已完成项（如“5/8 项”），中断后只补跑未完成项。",
          },
          {
            title: "扫描页本机识别、离线搜索",
            body: "本机 OCR 将可选文字铺在扫描页上，离线完成高亮批注与全文检索。",
          },
          {
            title: "带来源的表格与受控导出",
            body: "核对过的表格连同页码导出 CSV；报告与带批注 PDF 只通过你的保存对话框写出。",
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
              "在一个引导页里接入 OpenAI、DeepSeek、OpenRouter 或兼容服务，应用会先测通问答与识图模型再保存。",
              "也可以直接使用本机的 Ollama。",
              "密钥与服务地址绑定，存在 Windows 凭据管理器或 Linux Secret Service 里，macOS 上存在仅本人可读的文件里；若系统拒存，仅留在本次会话内存，绝不明文落盘。",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "会漏掉内容吗？",
            body: "会。每次回答都在 token 和步骤预算内阅读，因此搜不到不代表文档里没有相关内容。",
            steps: [
              "后台最多自动识别 50 页没有文字层的扫描页，其余按需识别，也可手动触发“识别无文字页面”。",
              "单次提问默认最多识别 10 页扫描页；文档里确实没写的内容会带“文档未提及”标记。",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "找到原文的引用还会错吗？",
            body: "会。PageWise 核对引文是否在原页且未被划掉、数字单位与年份是否一致，以及无条件“不得/可以”反转；更隐蔽的偏差仍可能放过。",
            steps: [
              "回答写完后，快速任务模型会把每个带引用的句子对照原文再读一遍。PageWise 用 Qwen 2.5 7B 自测时，240 句错的仍放过 20 句，248 句对的误标 12 句。",
              "引文对不上时，助手会在同一条回答里多走一步，重读那一页后改写这句话。",
              "带例外条件的禁令（如“未经同意不得转让”）为避免误报暂不自动判矛盾，漏掉前提条件时仍可能放过。",
              "扫描页识别出来的文字可能有误读，这类引用会标为“请看原页”。",
            ],
            asOf: "v52.0.0",
          },
        ],
      },
    ],
  },
});
