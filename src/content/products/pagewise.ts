import { defineProduct } from "../schema";

// Pictures: the app's UI harness at 25.0.0. The hero closes the assistant
// panel, asks from the margin bar, and shows the scripted answer's three
// cards beside page 1; the search showcase was captured at 24.0.0, and the
// opening-probe chart showcase records the measured numbers from v45–v46.
export default defineProduct({
  slug: "pagewise",
  line: "everyday",
  type: "desktop",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
  license: "MIT",
  firstOpen: { macos: "eachRelease" },
  repo: "hxddh/pagewise",
  featured: {
    order: 5,
    image: {
      src: "/assets/pagewise-analysis.webp",
      width: 2560,
      height: 1600,
      alt: {
        en: "PageWise with three verified answer cards in the margin beside page 1 of a PDF.",
        zh: "PageWise 在 PDF 第 1 页旁的页边显示三张已核对的回答卡片。",
      },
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
        "Files, chats, marks and scan text on your machine; API keys in the system credential store (an owner-only file on macOS), or session memory when refused; no telemetry.",
    },
    releaseHighlights: {
      version: "v47.0.0",
      written: "2026-12-19",
      items: [
        "The outline gains folded Tables and Definitions groups that jump to their page; searching a defined term shows the clause that defines it above the matches, and a section that another clause overrides points to it from the margin (“Overridden on p. 31”).",
        "Copying a selection over a table keeps it a Markdown table, and an equation keeps its LaTeX. The assistant reads a table that runs across pages as one, and a checklist that runs out of length continues on its own for up to four parts, with “Stop after this part”.",
        "The window starts with 31% less script, Settings shrinks from 14 rows to 9 (the page tone moves to the zoom menu), and right-clicking the page opens the system’s own menu; on a Mac the title bar shows the file’s proxy icon.",
        "An API key pasted with `Bearer `, spaces or invisible characters is cleaned before it is stored, and a large PDF whose piece-by-piece read stops answering is read whole after 30 s instead of waiting forever.",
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
            body: "Checks quoted wording, figures, units, dates and reversed prohibitions on the page—giving the model one extra pass to re-read and fix a broken quote.",
          },
          {
            title: "200 MB PDFs without waiting",
            body: "Files of 24 MB+ read by byte range (0.55 s and 16 MB in the 200 MB probe); switching documents paints page one immediately.",
          },
          {
            title: "Resumable review checklists",
            body: "Run a built-in playbook or your own saved checklist from the Record panel. PageWise tracks covered items (`5/8 items`) and pages read, and Continue re-runs only what is still open.",
          },
          {
            title: "Scanned pages, searchable locally",
            body: "Recognised text is laid over each scan on your machine so you can select, highlight and search across accents or hyphenated words without calling a model.",
          },
          {
            title: "Cited tables and controlled exports",
            body: "Export cited tables to CSV, or ask the assistant to save a Markdown report or highlighted PDF—it opens your save dialog and never writes files itself.",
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
            asOf: "v47.0.0",
          },
          {
            title: "Can it miss something?",
            body: "Yes. Each answer reads within a token and step budget, so a search miss does not mean the document contains no relevant information.",
            steps: [
              "In the background, PageWise reads at most 50 pages that have no text; the rest are read when needed, or all at once with “Read pages with no text”.",
              "A single question recognises up to 10 scanned pages by default, and a sentence stating something is absent ends with a “not in the document” mark.",
            ],
            asOf: "v47.0.0",
          },
          {
            title: "Can a found citation still be wrong?",
            body: "Yes. PageWise checks that the quoted words are on the page and not struck out, that figures, units and dates match, and catches unconditional reversals such as “shall not” vs “may”; subtler mistakes are not checked.",
            steps: [
              "When a quote does not hold, the assistant gets one extra step in the same answer to re-read the page and correct the sentence.",
              "A prohibition with an exception, such as “without consent”, is intentionally left unjudged to avoid false alarms, so leaving out a condition can still pass.",
              "Text read from a scan can be misread, so a citation on a scanned page may say “check the page”.",
            ],
            asOf: "v46.0.0",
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
      stays:
        "文件、会话、批注和识别出的文字都在本机；API 密钥存在系统凭据库（macOS 上是仅本人可读的文件；被拒时仅留当前会话内存，不落盘）；没有遥测。",
    },
    releaseHighlights: {
      version: "v47.0.0",
      items: [
        "大纲新增可折叠的“表格”和“定义”两组，点一下跳到所在页。搜索已定义的术语，会在匹配结果上方先显示定义它的条款；被其他条款优先适用的章节，页边会标出“第 31 页另有优先规定”，点击即跳过去。",
        "选中表格复制时仍是 Markdown 表格，公式保留 LaTeX。助手会把跨页的表格当成一张来读；核查清单因长度用尽而中断时会自动接着跑，最多四段，可点“本段结束后停止”。",
        "窗口启动时加载的脚本少了 31%，设置从 14 行精简到 9 行（页面色调移进缩放菜单），在页面上右键弹出系统原生菜单；Mac 的标题栏显示文件的代理图标。",
        "粘贴 API 密钥时带上的 `Bearer `、空格或不可见字符会先清理再保存；大 PDF 分块读取没有响应时，30 秒后改为整份读取，不再一直等待。",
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
            body: "核对引文是否真的在原页且未被划掉，比对数字、单位和年份，并揪出“不得/可以”反转或买卖方对调；引文对不上时自动给模型一次重读改写机会。",
          },
          {
            title: "200 MB 大文档不必干等",
            body: "24 MB 以上的 PDF 边翻页边按字节范围读取（实测 200 MB 扫描件首屏约 0.55 秒、仅占 16 MB 内存）；切换文档时立刻画出第一页，不等全文读完。",
          },
          {
            title: "核查清单支持断点续跑",
            body: "在记录面板运行内置剧本或你保存的核查清单，实时显示已完成项（如“5/8 项”）与读过的页码，暂停或漏项后点继续只补跑未完成项。",
          },
          {
            title: "扫描页本机识别、离线搜索",
            body: "识别出的文字铺在扫描页上，可直接选中、批注和全文检索；全文搜索不依赖模型，在本地就能跑完。",
          },
          {
            title: "带来源的表格与受控导出",
            body: "核对过的表格可连同页码导出 CSV；让助手保存报告或带高亮批注的 PDF 副本时，它只弹出系统保存框由你决定路径，绝不自行写文件。",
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
            asOf: "v47.0.0",
          },
          {
            title: "会漏掉内容吗？",
            body: "会。每次回答都在 token 和步骤预算内阅读，因此搜不到不代表文档里没有相关内容。",
            steps: [
              "后台最多自动识别 50 页没有文字层的扫描页，其余按需识别，也可手动触发“识别无文字页面”。",
              "单次提问默认最多识别 10 页扫描页；文档里确实没写的内容会带“文档未提及”标记。",
            ],
            asOf: "v47.0.0",
          },
          {
            title: "找到原文的引用还会错吗？",
            body: "会。PageWise 核对引文是否在原页且未被划掉、数字单位与年份是否一致，以及无条件“不得/可以”反转；更隐蔽的语义偏差不做判断。",
            steps: [
              "引文对不上时，助手会在同一条回答里多走一步，重读那一页后改写这句话。",
              "带例外条件的禁令（如“未经同意不得转让”）为避免误报暂不自动判矛盾，漏掉前提条件时仍可能放过。",
              "扫描页识别出来的文字可能有误读，这类引用会标为“请看原页”。",
            ],
            asOf: "v46.0.0",
          },
        ],
      },
    ],
  },
});
