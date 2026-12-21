// Home (design v9): porcelain horizon hero with live release pulse & 4-line
// interactive stage, four-line overview matrix, Selected work gallery,
// Agent-first hub, job router & handoffs + recent release velocity, and the
// filterable 22-tool shelf. Every fact derives from products, site.ts and releases.json.
import { products } from "../../content/products";
import { absoluteUrl, familyMembers, site, ui, workflows } from "../../content/site";
import { lines, type FamilyId, type Line, type Locale } from "../../content/schema";
import { otherLocale, pathFor, versionOf } from "./shared";
import { type PageLanguageLink, type PageSeo, buildSeo, languageLink } from "./seo";
import { type CatalogItem, catalogItem } from "./catalog";
import { releaseItems } from "./releases";

export type HomePageModel = {
  kind: "home";
  locale: Locale;
  current: "home";
  path: string;
  alternatePath: string;
  seo: PageSeo;
  language: PageLanguageLink;
  hero: {
    eyebrow: string;
    title: string;
    /** The title in pieces that never wrap inside ("|" in the copy). */
    titleParts: string[];
    lead: string;
    browse: { label: string; href: string };
    agents: { label: string; href: string };
    pulse: {
      items: Array<{ name: string; version: string }>;
      moreLabel: string;
      href: string;
    };
    trust: string[];
  };
  /** Four equal product lines with live counts and flagship names. */
  lineOverview: {
    title: string;
    lead: string;
    items: Array<{
      index: string;
      line: Line;
      label: string;
      countLabel: string;
      description: string;
      flagships: string;
    }>;
  };
  /** 4-Line Interactive Studio Stage links & localized copy. */
  stage: {
    copy: (typeof ui)["en"]["homeV9"]["stage"];
    links: Record<Line, string>;
  };
  /** The picks: featured products, each with a capture, its claim and its latest tag. */
  featured: {
    title: string;
    items: Array<
      CatalogItem & {
        eyebrow: string;
        headline: string;
        image: { src: string; width: number; height: number };
        /** The hero's own caption, so a pick that is not a plain capture says so here too. */
        caption?: string;
        /** The release the capture shows, when it is not the current one. */
        captured?: string;
      }
    >;
  };
  /** Agent-first hub: derived strictly from products declaring `agentAccess`. */
  agentHub: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Array<{
      slug: string;
      name: string;
      href: string;
      command: string;
      kind: string;
      summary: string;
    }>;
    tabs: Array<{ id: "claude" | "codex" | "llms"; label: string; code: string }>;
    copy: { copy: string; copied: string; failed: string };
  };
  /**
   * The router: each family's members by the step they take (`ui.families`),
   * then the workflows whose tools hand a file to the next.
   */
  jobs: {
    title: string;
    lead: string;
    families: Array<{
      id: FamilyId;
      title: string;
      kitHref: string;
      kitLabel: string;
      rows: Array<{ role: string; name: string; href: string; icon: string }>;
    }>;
    handoffs: {
      title: string;
      items: Array<{
        id: string;
        title: string;
        steps: Array<{
          name: string;
          href: string;
          icon: string;
          text: string;
          hands?: { before: string; format: string; after: string };
        }>;
      }>;
    };
  };
  /** Live release cadence ledger (newest five synced releases). */
  velocity: {
    title: string;
    lead: string;
    allLabel: string;
    allHref: string;
    items: Array<{
      name: string;
      href: string;
      version: string;
      released?: string;
      published?: string;
    }>;
  };
  /** The index: every product by line, in site order, the picks included, with filters. */
  more: {
    title: string;
    filters: { label: string; options: Array<{ key: string; label: string }> };
    groups: Array<{ line: Line; label: string; items: CatalogItem[] }>;
  };
  gallery: { previous: string; next: string };
  expectedText: string[];
};

const flagshipPicks: Record<Line, string[]> = {
  storage: ["sonde", "storage-agent-workbench", "corecut"],
  agents: ["pulse", "readout", "pressrun"],
  everyday: ["pagewise", "world-clock", "bilingual"],
  games: ["chessboard", "goban-studio", "world-machine"],
};

export function homePage(locale: Locale): HomePageModel {
  const copy = ui[locale];
  const v9 = copy.homeV9;
  const path = pathFor(locale);
  const alternatePath = pathFor(otherLocale(locale));
  const featured = products.filter((product) => product.featured).sort((a, b) => a.featured!.order - b.featured!.order);
  const bySlug = (slug: string) => products.find((product) => product.slug === slug)!;
  const latestReleases = releaseItems(locale);
  const agentProducts = products.filter((product) => product.agentAccess?.length);
  const fillCounts = (text: string) =>
    text.replace("{count}", String(products.length)).replace("{agents}", String(agentProducts.length));

  const mcpCommand = (slug: string) => bySlug(slug).agentAccess?.find((entry) => entry.command)?.command ?? slug;
  const claudeCode = [
    "# Add local MCP servers",
    `claude mcp add corecut -- ${mcpCommand("corecut")}`,
    `claude mcp add storage-agent -- ${mcpCommand("storage-agent-workbench")}`,
    "",
    "# Or inspect the machine-readable index",
    `curl -s ${absoluteUrl("/llms.txt")}`,
  ].join("\n");
  const codexCode = [
    "# ~/.codex/config.toml  or  .cursor/mcp.json",
    "[mcp_servers.corecut]",
    'command = "corecut"',
    'args = ["mcp"]',
    "",
    "[mcp_servers.storage_agent]",
    'command = "storage-agent"',
    'args = ["--mcp"]',
  ].join("\n");
  const llmsCode = [
    "# Every product has a Markdown twin & JSON catalog",
    `curl -s ${absoluteUrl("/llms.txt")}`,
    `curl -s ${absoluteUrl("/sonde.md")}`,
    `curl -s ${absoluteUrl("/catalog.json")}`,
  ].join("\n");

  return {
    kind: "home",
    locale,
    current: "home",
    path,
    alternatePath,
    seo: buildSeo({
      title: copy.homeMetaTitle,
      description: copy.homeDescription,
      path,
      alternatePath,
      locale,
      ogImage: site.og.home,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: site.brand,
        url: absoluteUrl(path),
        inLanguage: locale === "zh" ? "zh-CN" : "en",
        description: copy.homeDescription,
        publisher: { "@type": "Person", name: "hxddh", url: site.github },
      },
    }),
    language: languageLink(locale, alternatePath),
    hero: {
      eyebrow: copy.productIndex,
      title: copy.homeTitle.replaceAll("|", ""),
      titleParts: copy.homeTitle.split("|"),
      lead: copy.homeLead,
      browse: { label: fillCounts(v9.browseCta), href: "#tools" },
      agents: { label: v9.agentsCta, href: "#for-agents" },
      pulse: {
        items: latestReleases.slice(0, 3).map((item) => ({ name: item.name, version: item.version })),
        moreLabel: v9.pulseMore,
        href: pathFor(locale, "releases"),
      },
      trust: v9.trust.map(fillCounts),
    },
    lineOverview: {
      title: v9.linesTitle,
      lead: v9.linesLead,
      items: lines.map((line, index) => {
        const count = products.filter((product) => product.line === line).length;
        return {
          index: `0${index + 1}`,
          line,
          label: copy.groups[line],
          countLabel: v9.toolCount.replace("{count}", String(count)),
          description: v9.lineDescriptions[line],
          flagships: flagshipPicks[line].map((slug) => bySlug(slug)[locale].title).join(" · "),
        };
      }),
    },
    stage: {
      copy: v9.stage,
      links: {
        storage: pathFor(locale, "storage-agent-workbench"),
        agents: pathFor(locale, "pulse"),
        everyday: pathFor(locale, "world-clock"),
        games: pathFor(locale, "chessboard"),
      },
    },
    featured: {
      title: copy.featuredTitle,
      items: featured.map((product) => {
        const visual = product[locale].visual;
        if (visual.kind !== "screenshot")
          throw new Error(`${product.slug}: a featured product leads with a screenshot`);
        const version = versionOf(product.slug);
        return {
          ...catalogItem(product, locale),
          eyebrow: product[locale].eyebrow,
          headline: product[locale].headline,
          image: visual.image,
          caption: visual.caption,
          captured:
            visual.asOf && visual.asOf !== version ? copy.capturedAt.replace("{version}", visual.asOf) : undefined,
        };
      }),
    },
    agentHub: {
      eyebrow: v9.agentHub.eyebrow,
      title: v9.agentHub.title,
      lead: v9.agentHub.lead,
      items: agentProducts.map((product) => {
        const primary = product.agentAccess![0];
        return {
          slug: product.slug,
          name: product[locale].title,
          href: pathFor(locale, product.slug),
          command: primary.command ?? `${product.slug} --json`,
          kind: copy.agentKinds[primary.kind],
          summary: product[locale].summary,
        };
      }),
      tabs: [
        { id: "claude", label: v9.agentHub.tabs.claude, code: claudeCode },
        { id: "codex", label: v9.agentHub.tabs.codex, code: codexCode },
        { id: "llms", label: v9.agentHub.tabs.llms, code: llmsCode },
      ],
      copy: { copy: copy.copy, copied: copy.copied, failed: copy.copyFailed },
    },
    jobs: {
      title: copy.jobsTitle,
      lead: copy.jobsLead,
      families: (Object.keys(familyMembers) as FamilyId[]).map((id) => ({
        id,
        title: copy.families[id].title,
        kitHref: pathFor(locale, `kits/${copy.kits.items[id].slug}`),
        kitLabel: copy.kits.openKit,
        rows: familyMembers[id].map((slug) => ({
          role: copy.families[id].roles[slug],
          name: bySlug(slug)[locale].title,
          href: pathFor(locale, slug),
          icon: bySlug(slug).icon,
        })),
      })),
      handoffs: {
        title: copy.handoffsTitle,
        items: workflows.map((workflow) => ({
          id: workflow.id,
          title: copy.workflows[workflow.id].title,
          steps: workflow.steps.map((step, index) => ({
            name: bySlug(step.slug)[locale].title,
            href: pathFor(locale, step.slug),
            icon: bySlug(step.slug).icon,
            text: copy.workflows[workflow.id].steps[index],
            hands: step.hands
              ? {
                  before: copy.handoff.split("{format}")[0],
                  format: step.hands,
                  after: copy.handoff.split("{format}")[1] ?? "",
                }
              : undefined,
          })),
        })),
      },
    },
    velocity: {
      title: v9.velocity.title,
      lead: v9.velocity.lead,
      allLabel: v9.velocity.all,
      allHref: pathFor(locale, "releases"),
      items: latestReleases.slice(0, 5).map((item) => ({
        name: item.name,
        href: item.href,
        version: item.version,
        released: item.released,
        published: item.published,
      })),
    },
    more: {
      title: copy.moreToolsTitle,
      filters: {
        label: copy.filterLabel,
        options: [
          { key: "all", label: copy.allLabel },
          ...lines.map((line) => ({ key: line, label: copy.groups[line] })),
          { key: "agent", label: v9.agentFilter },
        ],
      },
      groups: lines.map((line) => {
        const items = products
          .filter((product) => product.line === line)
          .map((product) => catalogItem(product, locale));
        return {
          line,
          label: copy.groups[line],
          items,
        };
      }),
    },
    gallery: { previous: copy.gallery.previous, next: copy.gallery.next },
    expectedText: [copy.homeLead, copy.featuredTitle, copy.jobsTitle, copy.groups.storage],
  };
}
