// Home: the title and the shelf, the scenes, the handoffs, then every product by line.
import { products } from "../../content/products";
import { absoluteUrl, site, ui, workflows } from "../../content/site";
import { type BenchmarkGroup, lines, type Line, type Locale, type Product } from "../../content/schema";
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
    title: string;
    /** The title in pieces that never wrap inside ("|" in the copy). */
    titleParts: string[];
    lead: string;
    /** Every product, for the shelf of icons; its caption names the one pointed at. */
    shelf: CatalogItem[];
    about: { label: string; href: string };
  };
  /** The scenes: featured products, each its headline and a cropped picture on its own ground. */
  scenes: {
    label: string;
    items: Array<{
      slug: string;
      name: string;
      href: string;
      icon: string;
      headline: string;
      wide: boolean;
      frame: NonNullable<Product["featured"]>["frame"];
      image?: { src: string; width: number; height: number };
      /** In place of a picture: one group of the product page's chart. */
      chart?: BenchmarkGroup;
      /** What the picture is, when it is not a plain capture, and the release it shows, when not the current one. */
      notes: string[];
    }>;
  };
  /** The workflows whose tools hand a file to the next, and the coding-agent setup. */
  jobs: {
    handoffs: {
      title: string;
      items: Array<{
        id: string;
        title: string;
        /** `hands` is the format the next step reads. */
        steps: Array<{
          name: string;
          href: string;
          icon: string;
          text: string;
          hands?: string;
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
  /** The index: every product by line, in site order. */
  more: { title: string; groups: Array<{ line: Line; label: string; items: CatalogItem[] }> };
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
      title: copy.homeTitle.replaceAll("|", ""),
      titleParts: copy.homeTitle.split("|"),
      lead: copy.homeLead,
      shelf: products.map((product) => catalogItem(product, locale)),
      about: {
        label: copy.aboutHeadline.replace("{count}", String(products.length)).replace(/\.$/, ""),
        href: pathFor(locale, "about"),
      },
    },
    scenes: {
      label: copy.featuredTitle,
      items: featured.map((product) => {
        const { wide = false, frame, image: own, chart: measured } = product.featured!;
        const visual = product[locale].visual;
        const hero =
          visual.kind === "screenshot" ? { ...visual.image, asOf: visual.asOf, caption: undefined } : undefined;
        const chart = measured
          ? product[locale].showcases?.flatMap((item) => ("chart" in item ? item.chart.groups : []))[measured.group]
          : undefined;
        if (measured && !chart) throw new Error(`${product.slug}: no chart group ${measured.group} for its scene`);
        const image = chart ? undefined : (own?.[locale] ?? hero);
        if (!chart && !image)
          throw new Error(`${product.slug}: a scene needs an image where the hero is not a screenshot`);
        const stale = image?.asOf && image.asOf !== versionOf(product.slug);
        return {
          slug: product.slug,
          name: product[locale].title,
          href: pathFor(locale, product.slug),
          icon: product.icon,
          headline: product[locale].headline,
          wide,
          frame,
          image: image && { src: image.src, width: image.width, height: image.height },
          chart,
          notes: [
            measured?.caption[locale],
            image?.caption,
            stale ? copy.capturedAt.replace("{version}", image!.asOf!) : undefined,
          ].filter((note): note is string => Boolean(note)),
        };
      }),
    },
    jobs: {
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
            hands: step.hands,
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
    expectedText: [copy.homeLead, copy.handoffsTitle, copy.groups.storage],
  };
}
