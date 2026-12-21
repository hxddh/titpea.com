// Home: hero, the picks, the router (each kit by step, then the handoffs), then every product by line.
import { products } from "../../content/products";
import { absoluteUrl, familyMembers, site, ui, workflows } from "../../content/site";
import { lines, type FamilyId, type Line, type Locale } from "../../content/schema";
import { otherLocale, pathFor, versionOf } from "./shared";
import { type PageLanguageLink, type PageSeo, buildSeo, languageLink } from "./seo";
import { type CatalogItem, catalogItem } from "./catalog";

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
    about: { label: string; href: string };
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
      rows: Array<{ role: string; name: string; href: string; icon: string }>;
    }>;
    handoffs: {
      title: string;
      items: Array<{
        id: string;
        title: string;
        /** `hands` is the line before the next step, split around the format it names. */
        steps: Array<{
          name: string;
          href: string;
          icon: string;
          text: string;
          hands?: { before: string; format: string; after: string };
        }>;
      }>;
    };
    mcpSetup?: {
      summary: string;
      note: string;
      command: string;
      llmsLink: string;
      copy: { copy: string; copied: string; failed: string };
    };
  };
  /** The index: every product by line, in site order, the picks included, with filters. */
  more: {
    title: string;
    /** One chip per line, All, and Agent-ready: the groups below are the lines. */
    filters: { label: string; options: Array<{ key: string; label: string }> };
    groups: Array<{ line: Line; label: string; items: CatalogItem[] }>;
  };
  gallery: { previous: string; next: string };
  expectedText: string[];
};

export function homePage(locale: Locale): HomePageModel {
  const copy = ui[locale];
  const path = pathFor(locale);
  const alternatePath = pathFor(otherLocale(locale));
  const featured = products.filter((product) => product.featured).sort((a, b) => a.featured!.order - b.featured!.order);
  const bySlug = (slug: string) => products.find((product) => product.slug === slug)!;
  const mcpCommands = products.flatMap((product) => {
    const mcp = product.agentAccess?.find((access) => access.kind === "mcp" && access.command);
    if (!mcp?.command) return [];
    const name = product.slug === "storage-agent-workbench" ? "storage-agent" : product.slug;
    return [`claude mcp add ${name} -- ${mcp.command}`];
  });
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
      about: { label: copy.aboutMore, href: pathFor(locale, "about") },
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
    jobs: {
      title: copy.jobsTitle,
      lead: copy.jobsLead,
      families: (Object.keys(familyMembers) as FamilyId[]).map((id) => ({
        id,
        title: copy.families[id].title,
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
      mcpSetup:
        mcpCommands.length > 0
          ? {
              summary: copy.jobsMcpSetup.summary,
              note: copy.jobsMcpSetup.note,
              command: mcpCommands.join("\n"),
              llmsLink: copy.jobsMcpSetup.llmsLink,
              copy: { copy: copy.copy, copied: copy.copied, failed: copy.copyFailed },
            }
          : undefined,
    },
    more: {
      title: copy.moreToolsTitle,
      filters: {
        label: copy.filterLabel,
        options: [
          { key: "all", label: copy.allLabel },
          ...lines.map((line) => ({ key: line, label: copy.groups[line] })),
          { key: "agent", label: copy.agentFilter },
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
