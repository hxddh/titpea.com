// The whole content model in one place. A product is one file in
// ./products/<slug>.ts that satisfies `Product`; everything a page shows is
// read from that file, the site copy in ./site.ts, and ./releases.json.

export type Locale = "en" | "zh";
export const locales: Locale[] = ["en", "zh"];

export type Line = "storage" | "agents" | "everyday" | "games";
export const lines: Line[] = ["storage", "agents", "everyday", "games"];

export type Link = { label: string; href: string };
export type Image = { src: string; alt: string; width: number; height: number };

/**
 * Provenance: the release tag a capture or claim describes ("v14.0.0").
 * Optional. `npm run check` warns when the product's synced release is a
 * major version ahead of it, and lists every such capture and claim.
 */
export type AsOf = { asOf?: string };

/* ---------- Sections ---------- */

/**
 * A section's `label` / `kicker` is its short name in the local nav; it is not
 * shown on the page (headings carry sections alone). `nav` overrides it.
 */
type SectionNav = { nav?: string };

export type Card = {
  title: string;
  body: string;
  link?: Link;
};

/**
 * What the product does: its real highlights, one to six, never padded to
 * fill a grid.
 */
export type CardsSection = {
  kind: "cards";
  id: string;
  label: string;
  items: Card[];
};

/**
 * One measured row in a comparison chart: a label, the value written out, and
 * the raw seconds that set the bar's length. `fast` marks the product's row.
 */
export type BenchmarkRow = {
  label: string;
  seconds: number;
  /** The value as shown beside the bar ("0.82 s"). */
  display: string;
  fast?: true;
};

/**
 * One value in a resource row: the figure and what it measures. The label is
 * repeated per value, so the row works as a grid on desktop and two columns
 * on a phone without a table header.
 */
export type BenchmarkResourceValue = { value: string; label: string };

/** One tool's resource use: time, CPU, memory and receive bandwidth. */
export type BenchmarkResourceRow = {
  label: string;
  values: BenchmarkResourceValue[];
  fast?: true;
};

/** The resource half of a measured showcase, below the time bars. */
export type BenchmarkResources = {
  title: string;
  rows: BenchmarkResourceRow[];
  /** The trade-off in plain words; one or two short sentences. */
  note?: string;
};

/**
 * One measured group: bars on their own linear scale, with optional resource
 * values for the same group. A full-bucket group and a prefix group each get
 * their own scale, so neither comparison is flattened by the other.
 */
export type BenchmarkGroup = {
  /** The group's axis label, e.g. "Elapsed time · 2,763,919 objects". */
  label: string;
  rows: BenchmarkRow[];
  /** CPU, memory and bandwidth for this group, when measured. */
  resources?: BenchmarkResources;
};

/**
 * A small measured comparison. The bars share one linear scale from zero
 * within each group, so a much faster tool really is a much shorter bar; the
 * exact values sit beside them. The showcase's title, line and caption carry
 * the takeaway and the test conditions.
 */
export type BenchmarkChart = {
  groups: BenchmarkGroup[];
};

/**
 * One adoption question. `body` is the answer's first sentence or two;
 * `steps` holds what would otherwise be a wall of text: one short line per
 * step, condition or fact, rendered as a list. `asOf` names the release the
 * answer describes.
 */
export type FaqItem = Card & AsOf & { steps?: string[] };

/** Adoption questions, rendered as a disclosure list and as FAQPage structured data. */
export type FaqSection = { kind: "faq"; id: "faq"; label: string; items: FaqItem[] };

/** A city in the World Clock demo: a real IANA zone, so daylight saving is real. */
/** `at`: latitude and longitude, for the height of the sun over the city. */
export type DemoCity = { name: string; zone: string; country: string; at: [number, number] };

/**
 * A working copy of the World Clock popup's time scroll, run on the visitor's
 * own clock (public/scripts/demo-world-clock.js). Without JS, `fallback`
 * shows instead.
 */
export type WorldClockDemo = {
  kind: "worldClock";
  /** Accessible name of the popup copy. */
  label: string;
  tomorrow: string;
  yesterday: string;
  /** Accessible name of the strip of sky, a slider. */
  slider: string;
  /** What a screen reader hears while the popup shows the current time. */
  now: string;
  /** The button that returns to the current time. */
  reset: string;
  /** Beside the date until the reader moves the time. */
  hint: string;
  /** The cities after the visitor's own; one that shares the visitor's zone is skipped, as in the extension. */
  cities: DemoCity[];
  /** Names the visitor's own zone when it matches; otherwise the zone's last segment. */
  localNames: DemoCity[];
  fallback: Image & { caption: string };
};

/**
 * One puzzle from the app's shipped set, solved on the page
 * (public/scripts/demo-chess.js). Moves are checked against `line` only; the
 * board renders without JS as the static position.
 */
export type ChessPuzzleDemo = {
  kind: "chessPuzzle";
  /** The puzzle position, side to move included. */
  fen: string;
  /** The solution: the solver's moves and the forced replies, alternating. */
  line: Array<{ from: string; to: string; san: string }>;
  label: string;
  prompt: string;
  /** After a solver move that is right but not yet mate. */
  good: string;
  /** `{move}` is the reply's SAN. */
  reply: string;
  wrong: string;
  solved: string;
  reset: string;
  /** `{piece}` and `{square}`. */
  selected: string;
  /** `{square}` and `{piece}`; an empty square reads as the square alone. */
  square: string;
  /** `{color}` and `{piece}`. */
  piece: string;
  colors: { w: string; b: string };
  pieces: { k: string; q: string; r: string; b: string; n: string; p: string };
};

/**
 * Bilingual's peek: a sample paragraph whose translation shows beside it only
 * while the reveal key is held (⌥ on Mac, Shift elsewhere, chosen as the
 * extension does), or while the toggle is on (public/scripts/demo-bilingual.js).
 * Both texts are written for the page; the caption must say they are samples.
 */
export type BilingualDemo = {
  kind: "bilingual";
  /** Accessible name of the demo. */
  label: string;
  /** BCP 47 tags of the two texts. */
  sourceLang: string;
  targetLang: string;
  source: string;
  translation: string;
  /** `{key}` is the platform's reveal key. */
  hint: string;
  /** Shown instead of the hint on touch screens. */
  touchHint: string;
  /** The toggle button, for touch, keyboard and screen readers. */
  show: string;
  /** The same button while the translation shows. */
  hide: string;
  /** Announced when the translation appears; `{text}` is the translation. */
  shown: string;
  hidden: string;
  /** Labels the translation for screen readers. */
  translationLabel: string;
};

/** A live demo of the product's core mechanic, captioned with what it is. */
export type DemoSection = {
  kind: "demo";
  id: string;
  title: string;
  body: string;
  /** Says what the demo is, for example a working copy, or where its data comes from. */
  caption: string;
  demo: ChessPuzzleDemo;
};

export type Section = (CardsSection | FaqSection | DemoSection) & SectionNav;

/* ---------- The product object ---------- */

type VisualBase = {
  label: string;
};

export type Visual = VisualBase &
  (
    | ({
        kind: "screenshot";
        image: Image;
        /** Shown under the image; required wording for anything that is not a plain capture. */
        caption?: string;
      } & AsOf)
    | {
        kind: "skillMap";
        kicker: string;
        title: string;
        body: string;
        cards: Array<{ number: string; title: string; body: string }>;
      }
    | {
        kind: "httpTerminal";
        /** The window's title: what the output is. */
        kicker: string;
        command: string;
        requestLabel: string;
        method: string;
        url: string;
        requestMeta: string;
        responseLabel: string;
        response: string;
        responseMeta: string;
        body: string;
        footnotes: string[];
      }
    | {
        kind: "terminalBrief";
        /** The window's title: what the output is. */
        kicker: string;
        command: string;
        filesLabel: string;
        files: string[];
        briefLabel: string;
        brief: string;
        footnotes: string[];
      }
    | {
        kind: "menuBar";
        menubarLabel: string;
        glanceTitle: string;
        headerStatus: string;
        /** Optional second header line: the counts the first one leaves out. */
        headerAgents?: string;
        sections: Array<{
          /** Omit for one ungrouped list, as the tray shows since Pulse 26. */
          title?: string;
          /** The first row is the one selected; an `idle` one is the fold the idle sessions sit in. */
          rows: MenuBarRow[];
        }>;
        /**
         * Optional animation (public/scripts/demo-pulse.js): the menu bar and
         * the tray step through these scenes in order and loop. The fields
         * above are the still shown without JS and under reduced motion. Each
         * scene is the popover opened anew, so its most pressing row comes first;
         * all have the same number of rows.
         */
        scenes?: Array<{
          lamp: MenuBarRow["state"];
          /** Menu-bar title: how many wait, or how many results there are when more than one. */
          glanceTitle?: string;
          headerStatus: string;
          headerAgents?: string;
          /** The lamp's tooltip: the rule that set it (Pulse's lampSentence). */
          lampSentence: string;
          rows: MenuBarRow[];
        }>;
        /** The still's tooltip, shown with `scenes`. */
        lampSentence?: string;
      }
    | {
        /** A live demo as the hero object, captioned with what it is. */
        kind: "demo";
        caption: string;
        demo: WorldClockDemo | BilingualDemo;
      }
  );

/** A session in Pulse's popover: whose it is and how it stands in one mark, its title, what it came to, then the facts. */
export type MenuBarRow = {
  title: string;
  /** What it asks, what it concluded, or the step it is on. */
  headline?: string;
  /** Whose session it is; its mark comes from /assets/pulse-agents.webp, the app's own. */
  agent?: "Claude" | "Codex" | "OpenCode";
  /** The facts: its project and branch. */
  meta?: string;
  /** Leads the facts in red while it waits ("Asked permission"). */
  wait?: string;
  /** End the facts once a turn is over: lines added and removed. */
  added?: string;
  removed?: string;
  state: "waiting" | "done" | "running" | "idle";
  /** How long ago it last did something. */
  chip?: string;
};

export type VisualKind = Visual["kind"];

/**
 * A capture after the hero: its claim and one line, then the picture whole
 * (a tall one on the product's scene). `asOf` names the release it shows.
 */
export type ImageShowcase = Image &
  AsOf & {
    /** Omitted for a capture; `chart` is the other showcase kind. */
    kind?: "image";
    title: string;
    body: string;
    /**
     * A short muted screen recording of the real app. The image above is its
     * poster and the fallback; the recording plays only in view and never under
     * reduced motion.
     */
    video?: { mp4: string; webm?: string };
    /** Shown under the image; required wording for anything that is not a plain capture. */
    caption?: string;
    /**
     * The same screen captured in dark appearance, same aspect ratio: shown
     * instead of `src` when the page is dark (system or the header toggle).
     */
    dark?: { src: string; width: number; height: number };
  };

/**
 * A measured comparison after the hero: bars and values under the claim
 * and its line (Showcases.astro).
 */
export type ChartShowcase = AsOf & {
  kind: "chart";
  title: string;
  body: string;
  /** Shown under the chart: test conditions and tool versions. */
  caption?: string;
  chart: BenchmarkChart;
};

export type Showcase = ImageShowcase | ChartShowcase;

/**
 * A command that installs the product. `on` lists the platforms it works on,
 * as its comment says ("Install (Linux, macOS)"); omitted, it works wherever
 * the product does. The hero offers the first one that fits the reader's
 * system (public/scripts/install.js); without scripts, the first one.
 */
export type Install = { on?: Platform["id"][] };

/** Commands a reader can copy. Only commands that appear verbatim in the product's README. */
export type Commands = {
  title: string;
  sub?: string;
  /**
   * `capturedOutput` is real, captured output of that exact command (never
   * written by hand); `asOf` names the release it was captured from.
   */
  items: Array<{ comment: string; command: string; capturedOutput?: string; install?: Install } & AsOf>;
};

/**
 * Hand-written release highlights for one tag, in this page's language. Used
 * only while that tag is the latest release; when stale, Releases shows only
 * the tag, date and notes link (never raw GitHub text).
 */
export type ReleaseHighlights = {
  version: string;
  summary?: string;
  items: string[];
  /**
   * The day these highlights were written (YYYY-MM-DD). The feed dates an
   * entry by the later of this and the release, so a reader sees the entry
   * change when highlights arrive after the release. Set it in English.
   */
  written?: string;
};

/**
 * How a product touches the network, for the site's privacy index. Filled only
 * from what the product's docs or privacy policy
 * says: `network` is the level (none, only when you ask, or on its own),
 * `networkNote` the short phrase beside it, `stays` where the data stays.
 */
export type PrivacySummary = {
  network: "none" | "onRequest" | "automatic";
  networkNote: string;
  stays: string;
  /** The product's full privacy policy, when it has one. */
  policy?: Link;
};

export type ProductCopy = {
  /** The product's one name in this language: page, menus, Home, footer, Releases. */
  title: string;
  description: string;
  eyebrow: string;
  /** The hero h1: one plain sentence saying what changes for the reader, not the name. */
  headline: string;
  lead: string;
  /** One line of value: Home's index, the share image, Releases' feed. */
  summary: string;
  /** `soon` renders the label as an unlinked, not-yet-available action (a store listing still in review). */
  primaryCta: Link & { soon?: true };
  secondaryCta: Link;
  /**
   * What it is built with or works against, in this language ("Rust",
   * "S3-compatible"): shown as tags after the platforms. Never a feature.
   */
  stack?: string[];
  commands?: Commands;
  visual: Visual;
  showcases?: Showcase[];
  sections: Section[];
  releaseHighlights?: ReleaseHighlights;
  privacy: PrivacySummary;
};

/**
 * Where a product runs; `min` is the oldest supported version ("14", "8.0").
 * `intel` is for a macOS build that needs Apple silicon: the tag of the last
 * release that runs on an Intel Mac, or false when there is none to offer.
 * The page then says Apple silicon beside macOS, and links that release.
 */
export type Platform = {
  id: "macos" | "windows" | "linux" | "chrome" | "android";
  min?: string;
  intel?: string | false;
};
export const platformOrder: Platform["id"][] = ["macos", "windows", "linux", "chrome", "android"];

/**
 * An unsigned or unnotarized build and the one step that opens it, as the
 * product's docs state it. The words come from site.ts (`ui.firstOpen`), so
 * every product says it the same way.
 */
export type FirstOpen = {
  /** "once": the first launch only; "eachRelease": after every new version. */
  macos?: "once" | "eachRelease";
  /** The step applies from this macOS version on ("15"). */
  macosFrom?: string;
  /** Windows SmartScreen warns the first time. */
  windows?: true;
};

/**
 * How a coding agent drives the product, as its own docs say: an MCP server
 * it serves (`mcp`), machine-readable output (`json`), or skills it installs
 * into an agent (`skill`). A `command` must appear verbatim in the product's
 * English copy (npm run check), so nothing here is written twice or guessed.
 * Read by /llms.txt, the product's Markdown page and /catalog.json.
 */
export type AgentAccess = { kind: "mcp" | "json" | "skill"; command?: string };

/** What the product is (drives `ui.kinds` and Home's CLI tag). */
export type ProductType = "cli" | "pi" | "actions" | "desktop" | "mac" | "extension" | "game";
/** Kinds a reader can filter Home by: what you install it into. */
export const isCommandLine = (type: ProductType) => type === "cli" || type === "pi" || type === "actions";
/** Products that work together; members are listed in site.ts (`familyMembers`), roles in `ui.families`. */
export type FamilyId = "s3" | "agents";

export type Product = {
  slug: string;
  /** Catalog group and header dropdown. */
  line: Line;
  type: ProductType;
  /** Operating systems or browsers it runs on, in any order (shown in `platformOrder`). Empty for a CLI built from source. */
  platforms: Platform[];
  /** SPDX-style licence name, when the source is published. */
  license?: string;
  /**
   * The current version of a product without a synced release (a Chrome Web
   * Store listing, an app not yet in a store), written as a tag ("v9.0.0").
   * A product with an entry in releases.json never sets it.
   */
  version?: string;
  firstOpen?: FirstOpen;
  /**
   * Structured data's Offer. Omitted means free (price 0); "unannounced"
   * leaves the Offer out until a price is set, so search engines are not told it is free.
   */
  price?: "unannounced";
  /**
   * The products with a scene on Home (four to eight): the product's headline
   * on its own ground, over a picture cropped to its telling part. The
   * product's page shows the capture whole.
   */
  featured?: {
    /** Order on Home, from 1. */
    order: number;
    /** Across the page; otherwise half of it. Halves come in pairs. */
    wide?: true;
    /** How the picture sits (home.css): a whole window, a chess board, a page in a browser, a document in a small window, a measured chart, or key art to the edge. */
    frame: "window" | "board" | "page" | "document" | "chart" | "art";
    /** The picture per language; omitted, the hero screenshot. A caption is required when it is not a plain capture. */
    image?: Record<Locale, { src: string; width: number; height: number; caption?: string } & AsOf>;
    /** For `chart`, in place of a picture: one group (from 0) of the page's chart, drawn from the same figures, and when it was measured. */
    chart?: { group: number; caption: Record<Locale, string> };
  };
  /**
   * App icon: hero, local nav, catalog, About, 404, share image. Required
   * (npm run check). Official artwork or a site-designed tile; see design/icons.
   */
  icon: string;
  /** GitHub repository whose latest release fills `{version}`. */
  repo?: string;
  agentAccess?: AgentAccess[];
  og: string;
  schema: {
    category: "DeveloperApplication" | "BrowserApplication" | "GameApplication" | "BusinessApplication";
  };
  /** Long pages pin their own section links in the local nav. */
  sectionIndex: boolean;
  en: ProductCopy;
  zh: ProductCopy;
};

/**
 * A product's copy may name a platform's minimum as `{min:<id>}` ("Chrome
 * {min:chrome} or later"): it is filled here from `platforms`, so the FAQ and
 * the facts band read one field. A token for a platform with no `min` throws.
 */
export function defineProduct(product: Product): Product {
  const fill = (value: unknown): unknown => {
    if (typeof value === "string") {
      return value.replace(/\{min:(\w+)\}/g, (_, id: string) => {
        const min = product.platforms.find((platform) => platform.id === id)?.min;
        if (!min) throw new Error(`${product.slug}: {min:${id}} names no platform minimum`);
        return min;
      });
    }
    if (Array.isArray(value)) return value.map(fill);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, fill(child)]));
    }
    return value;
  };
  return { ...product, en: fill(product.en) as ProductCopy, zh: fill(product.zh) as ProductCopy };
}
