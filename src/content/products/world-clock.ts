import { defineProduct } from "../schema";

export default defineProduct({
  slug: "world-clock",
  line: "everyday",
  type: "extension",
  platforms: [{ id: "chrome", min: "123" }],
  featured: {
    order: 5,
    frame: "popup",
    image: {
      en: { src: "/assets/world-clock-meet-en.webp", width: 1080, height: 1224, asOf: "v10.1.0" },
      zh: { src: "/assets/world-clock-meet-zh.webp", width: 1080, height: 1224, asOf: "v10.1.0" },
    },
  },
  icon: "/assets/icons/world-clock.webp",
  og: "/assets/og-world-clock.png",
  schema: {
    category: "BrowserApplication",
  },
  sectionIndex: false,
  en: {
    title: "World Clock",
    description:
      "Chrome extension that shows the time in your cities under a strip of real sky. Drag it to any hour and see who is at work, and when you all are.",
    eyebrow: "Time zone extension for Chrome",
    headline: "Drag the sky to find an hour that suits everyone.",
    lead: "One popup shows the time in all your cities. A strip of sky runs from night to day; drag it, and every clock moves along.",
    summary: "The time in the cities you choose, and a strip of sky you drag to any hour.",
    primaryCta: {
      label: "Install",
      href: "https://chromewebstore.google.com/detail/world-clock/mghphbjnicggehnhbjbpjddfidkepnfp",
    },
    secondaryCta: {
      label: "Privacy details",
      href: "https://chromewebstore.google.com/detail/world-clock/mghphbjnicggehnhbjbpjddfidkepnfp/privacy",
    },
    privacy: {
      network: "none",
      networkNote: "No network requests, and no web pages read. No data collection, no analytics, no account.",
      stays:
        "Cities, theme and time format sync through Chrome storage between your own browsers, never to the developer.",
      policy: {
        label: "Privacy details",
        href: "https://chromewebstore.google.com/detail/world-clock/mghphbjnicggehnhbjbpjddfidkepnfp/privacy",
      },
    },
    releaseHighlights: {
      version: "v10.1.0",
      written: "2026-12-26",
      items: [
        "A strip of sky across the popup shows day, dusk and night where you are; drag it to move every clock.",
        "Each city has a small window on its own sky, and while time moves the line under it marks its working day.",
        "Look at any date within ten years, and search cities by country or by offset, such as UTC+8.",
      ],
    },
    visual: {
      kind: "demo",
      label: "World Clock",
      caption: "Drag the sky, or use the arrow keys. Esc returns to now.",
      demo: {
        kind: "worldClock",
        label: "World Clock popup, working copy",
        tomorrow: "Tomorrow",
        yesterday: "Yesterday",
        slider: "Move through time",
        now: "Now",
        reset: "from now; back to now",
        hint: "Drag the sky",
        // The extension's default cities (popup.js defaultCities).
        cities: [
          { name: "New York", zone: "America/New_York", country: "US", at: [40.7, -74] },
          { name: "London", zone: "Europe/London", country: "GB", at: [51.5, -0.1] },
          { name: "Tokyo", zone: "Asia/Tokyo", country: "JP", at: [35.7, 139.7] },
          { name: "Sydney", zone: "Australia/Sydney", country: "AU", at: [-33.9, 151.2] },
        ],
        localNames: [
          { name: "Beijing", zone: "Asia/Shanghai", country: "CN", at: [39.9, 116.4] },
          { name: "Hong Kong", zone: "Asia/Hong_Kong", country: "HK", at: [22.3, 114.2] },
          { name: "Taipei", zone: "Asia/Taipei", country: "TW", at: [25, 121.6] },
          { name: "Singapore", zone: "Asia/Singapore", country: "SG", at: [1.4, 103.8] },
          { name: "Berlin", zone: "Europe/Berlin", country: "DE", at: [52.5, 13.4] },
          { name: "Paris", zone: "Europe/Paris", country: "FR", at: [48.9, 2.4] },
          { name: "Los Angeles", zone: "America/Los_Angeles", country: "US", at: [34.1, -118.2] },
          { name: "Chicago", zone: "America/Chicago", country: "US", at: [41.9, -87.6] },
        ],
        fallback: {
          src: "/assets/world-clock-now-en.webp",
          alt: "The popup in London at 9:20 AM: the time large at the top, under it a strip of sky from night through dawn to a blue day with a needle at the present hour, then New York, San Francisco, Berlin and other cities, each with a round window on its own sky",
          width: 1080,
          height: 1560,
          caption: "The popup at the present hour; cities are examples.",
        },
      },
    },
    showcases: [
      {
        src: "/assets/world-clock-meet-en.webp",
        alt: "The popup in dark mode, moved ahead 4 hours 40 minutes to 2:00 PM in London: the large time has turned orange, a button beside it says how far it moved, and an orange line runs under a stretch of the sky; New York reads 9:00 AM, Berlin and Paris 3:00 PM, and a white line under each city marks its working day",
        width: 1080,
        height: 1224,
        asOf: "v10.1.0",
        title: "When everyone is at work",
        body: "The line under the sky marks the hours all your cities share. While you drag, a line under each city marks its own working day.",
        caption: "Moved to an hour that suits all; cities are examples.",
      },
      {
        src: "/assets/world-clock-names-en.webp",
        alt: "World Clock’s settings, with one city renamed “Alice” and open for editing: its name and its working hours; below, previews of the five themes and switches for appearance and time format",
        width: 1080,
        height: 1800,
        asOf: "v10.1.0",
        title: "Name a clock after a person",
        body: "Give it their working hours too, night shifts included. Every mark in the popup follows them.",
        caption: "Settings, editing one entry; names and cities are examples.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "What the popup tells you",
        items: [
          {
            title: "Who is at work",
            body: "Outside working hours a city fades. They run 9:00–18:00 unless you change them, and weekends follow each city’s country.",
          },
          {
            title: "Offsets from you",
            body: "Each city shows how far it is from you, like +7h or −5h, and Tomorrow or Yesterday.",
          },
          {
            title: "Clock changes ahead",
            body: "A daylight-saving change is flagged two weeks early, like −7h → −8h.",
          },
          {
            title: "Any city, any day",
            body: "Search by city, country or offset, in any of nine languages. The calendar button opens any date within ten years.",
          },
          { title: "Copy the times", body: "Click a time to copy it, or press ⌘C / Ctrl+C to copy every city." },
          {
            title: "Five themes",
            body: "Default, Terminal, Magazine, Paper and Contrast, each in Auto, Light or Dark.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "What do I need to run it?",
            body: "Chrome {min:chrome} or later. It works offline.",
          },
          {
            title: "How many cities can I keep?",
            body: "Up to 10. In Settings you can drag them into any order, or use Alt with the arrow keys, and switch between 12-hour and 24-hour time.",
          },
          {
            title: "Is it free?",
            body: "Yes, on the Chrome Web Store, and it needs no account.",
          },
        ],
      },
    ],
  },
  zh: {
    title: "世界时钟",
    description:
      "Chrome 扩展：一个弹窗里看各个城市的时间。拖动上方那条天色，就能查任意时刻谁在上班、大家什么时候都有空。",
    eyebrow: "Chrome 时区扩展",
    headline: "拖动天色，找个都方便的时间",
    lead: "一个弹窗里看所有城市的时间。上方那条天色从夜晚到白天，拖动它，每个城市的时间跟着走。",
    summary: "你选的几个城市现在几点；拖动天色，就能看任意时刻。",
    primaryCta: {
      label: "安装",
      href: "https://chromewebstore.google.com/detail/world-clock/mghphbjnicggehnhbjbpjddfidkepnfp",
    },
    secondaryCta: {
      label: "隐私说明",
      href: "https://chromewebstore.google.com/detail/world-clock/mghphbjnicggehnhbjbpjddfidkepnfp/privacy",
    },
    privacy: {
      network: "none",
      networkNote: "不联网，也不读取网页。不收集数据，没有分析服务，也不需要账号。",
      stays: "城市、主题和时间格式通过 Chrome 存储在你自己的浏览器之间同步，不发给开发者。",
      policy: {
        label: "隐私说明",
        href: "https://chromewebstore.google.com/detail/world-clock/mghphbjnicggehnhbjbpjddfidkepnfp/privacy",
      },
    },
    releaseHighlights: {
      version: "v10.1.0",
      items: [
        "弹窗里多了一条天色：你这里的白天、黄昏和夜晚一目了然，拖动它，所有时钟一起走。",
        "每个城市有一扇看天色的小窗；调整时间时，城市下方的线会变成它的工作时段。",
        "十年之内的任何一天都能查；搜索城市时，也可以输入国家，或 UTC+8 这样的时差。",
      ],
    },
    visual: {
      kind: "demo",
      label: "世界时钟",
      caption: "试一试，用你电脑的时间：方向键也能调，Esc 回到现在。",
      demo: {
        kind: "worldClock",
        label: "世界时钟弹窗演示，可直接操作",
        tomorrow: "明天",
        yesterday: "昨天",
        slider: "调整时间",
        now: "现在",
        reset: "，回到现在",
        hint: "拖动天色",
        cities: [
          { name: "纽约", zone: "America/New_York", country: "US", at: [40.7, -74] },
          { name: "伦敦", zone: "Europe/London", country: "GB", at: [51.5, -0.1] },
          { name: "东京", zone: "Asia/Tokyo", country: "JP", at: [35.7, 139.7] },
          { name: "悉尼", zone: "Australia/Sydney", country: "AU", at: [-33.9, 151.2] },
        ],
        localNames: [
          { name: "北京", zone: "Asia/Shanghai", country: "CN", at: [39.9, 116.4] },
          { name: "香港", zone: "Asia/Hong_Kong", country: "HK", at: [22.3, 114.2] },
          { name: "台北", zone: "Asia/Taipei", country: "TW", at: [25, 121.6] },
          { name: "新加坡", zone: "Asia/Singapore", country: "SG", at: [1.4, 103.8] },
          { name: "柏林", zone: "Europe/Berlin", country: "DE", at: [52.5, 13.4] },
          { name: "巴黎", zone: "Europe/Paris", country: "FR", at: [48.9, 2.4] },
          { name: "洛杉矶", zone: "America/Los_Angeles", country: "US", at: [34.1, -118.2] },
          { name: "芝加哥", zone: "America/Chicago", country: "US", at: [41.9, -87.6] },
        ],
        fallback: {
          src: "/assets/world-clock-now-zh.webp",
          alt: "弹窗停在北京时间 17:20：上方是大字的时间，下面一条天色从夜晚经过清晨到白天再入夜，指针停在此刻；再往下是东京、新加坡、伦敦、柏林和纽约，每个城市有一扇显示当地天色的小圆窗",
          width: 1080,
          height: 1560,
          caption: "弹窗显示此刻的时间；城市为示例。",
        },
      },
    },
    showcases: [
      {
        src: "/assets/world-clock-meet-zh.webp",
        alt: "深色模式的弹窗，北京时间往后调了 22 小时 40 分，到 16:00：大字的时间变成橙色，旁边的按钮写着调了多久，天色下方 16 点到 18 点有一段橙线；香港和新加坡也是 16:00，柏林 09:00，每个城市下方的白条是它的工作时段",
        width: 1080,
        height: 1224,
        asOf: "v10.1.0",
        title: "找出大家都在上班的时候",
        body: "天色下方的那条线，标出所有城市都在上班的几小时。拖动时，每个城市也会显示自己的工作时段。",
        caption: "调到大家都在上班的时刻；城市为示例。",
      },
      {
        src: "/assets/world-clock-names-zh.webp",
        alt: "世界时钟设置页，一个城市改名为“Alice”，编辑栏展开，可以改名称和工作时间；下面是五种主题的预览，以及外观和时间格式的切换",
        width: 1080,
        height: 1800,
        asOf: "v10.1.0",
        title: "条目可以用人名",
        body: "还能单独设工作时间，夜班也行；各处的标记都按这个时间来。",
        caption: "设置页，编辑一项；名字和城市为示例。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "弹窗里能看到什么",
        items: [
          {
            title: "谁在上班",
            body: "下班的城市会变淡。工作时间默认 9 点到 18 点，可以自己改；周末按各城市所在国家算。",
          },
          { title: "相对你的时差", body: "每个城市标出和你相差几小时，如 +7h、−5h，以及是明天还是昨天。" },
          { title: "提前提示夏令时", body: "夏令时带来的时差变化提前两周标出，如 −7h → −8h。" },
          {
            title: "哪个城市、哪一天都行",
            body: "城市、国家和时差都能搜，九种语言都认。点日历按钮，可以查十年之内的任何一天。",
          },
          { title: "复制时间", body: "点一下复制一个时间，或按 ⌘C / Ctrl+C 复制全部城市。" },
          { title: "五种主题", body: "默认、终端、杂志、纸张、高对比；外观可选自动、浅色或深色。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "需要什么环境？",
            body: "Chrome {min:chrome} 或更高版本。离线也能用。",
          },
          {
            title: "最多能放几个城市？",
            body: "最多 10 个。在设置里拖动调整顺序，或按住 Alt 用方向键移动；12 小时制和 24 小时制也在那里切换。",
          },
          {
            title: "收费吗？",
            body: "不收费，在 Chrome 网上应用店直接安装，也不需要账号。",
          },
        ],
      },
    ],
  },
});
