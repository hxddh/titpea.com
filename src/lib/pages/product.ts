// Product pages: copy with its synced version, structured data, local nav.
import { absoluteUrl, familyMembers, site, ui } from "../../content/site";
import {
  type FamilyId,
  type Line,
  type Locale,
  type Platform,
  type Product,
  type ProductCopy,
} from "../../content/schema";
import { otherLocale, pageTitle, pathFor, plainText, versionOf } from "./shared";
import { type PageLanguageLink, type PageSeo, buildSeo, languageLink } from "./seo";
import { maxNavLinks } from "./nav";
import { type CatalogItem, type Family, familyFor, relatedFor } from "./catalog";
import { firstOpenLines, platformLabels, productFacts, type ProductFacts } from "./facts";
import { installCommands, markdownPath } from "./machine";

export type ProductAgentConnect = {
  eyebrow: string;
  title: string;
  lead: string;
  kindsLabel: string;
  kinds: string[];
  markdownHref: string;
  markdownLabel: string;
  llmsLabel: string;
  snippetLabel: string;
  snippet: string;
};

export type ProductPageModel = {
  kind: "product";
  locale: Locale;
  slug: string;
  line: Line;
  current: string;
  path: string;
  alternatePath: string;
  seo: PageSeo;
  language: PageLanguageLink;
  copy: ProductCopy;
  icon: string;
  /** This page as Markdown, for agents. */
  markdownPath: string;
  /** Install commands, each with the platforms it works on; the hero offers the first that fits. */
  install: Array<{ comment: string; command: string; on: string[]; tabLabel: string }>;
  /** Auto-derived Connect your agent block when the product declares agentAccess. */
  agentConnect?: ProductAgentConnect;
  /** Workflow kit guide link for products in a named family. */
  kitLink?: { label: string; href: string };
  /** Platforms, stack, licence and version, from the catalog and releases.json. */
  facts: ProductFacts;
  /** The first-open guide beside the download, for an unnotarized build. */
  firstOpen?: { summary: string; lines: string[] };
  /** The primary action downloads a release, so the button carries the tag. */
  downloadsRelease: boolean;
  sectionIndex: boolean;
  navItems: Array<{ id: string; label: string }>;
  /** Members of a family see the whole family, with this page marked, at the page's end. */
  family?: Family;
  /** Otherwise up to three products of the same line. */
  related?: { title: string; items: CatalogItem[] };
  primaryCta?: string;
  expectedText: string[];
};

function buildAgentConnect(
  product: Product,
  copy: ProductCopy,
  locale: Locale,
  mdPath: string,
): ProductAgentConnect | undefined {
  const access = product.agentAccess;
  if (!access || access.length === 0) return undefined;
  const words = ui[locale];
  const cfg = words.productV9.agentConnect;
  const mcp = access.find((item) => item.kind === "mcp" && item.command);
  const firstCmd = access.find((item) => item.command)?.command;
  const mdUrl = absoluteUrl(mdPath);
  const snippet = mcp?.command
    ? `# Register MCP server\nclaude mcp add ${product.slug} -- ${mcp.command}\n\n# Or fetch this page as Markdown\ncurl -s ${mdUrl}`
    : firstCmd
      ? `# Machine-readable invocation\n${firstCmd}\n\n# Or fetch this page as Markdown\ncurl -s ${mdUrl}`
      : `# Fetch this page as Markdown\ncurl -s ${mdUrl}`;
  return {
    eyebrow: cfg.eyebrow,
    title: cfg.title.replace("{title}", copy.title),
    lead: cfg.lead,
    kindsLabel: cfg.kindsLabel,
    kinds: access.map((item) => words.agentKinds[item.kind]),
    markdownHref: mdPath,
    markdownLabel: cfg.markdownLabel,
    llmsLabel: cfg.llmsLabel,
    snippetLabel: mcp ? cfg.snippetMcp : cfg.snippetCli,
    snippet,
  };
}

function familyIdFor(slug: string): FamilyId | undefined {
  for (const [id, members] of Object.entries(familyMembers) as Array<[FamilyId, string[]]>) {
    if (members.includes(slug)) return id;
  }
  return undefined;
}

function productStructuredData(product: Product, copy: ProductCopy, path: string, locale: Locale, version?: string) {
  const faq = copy.sections.find((section) => section.kind === "faq");
  const action = !copy.primaryCta.soon && copy.primaryCta.href.startsWith("http") ? copy.primaryCta.href : undefined;
  const repoUrl = product.repo
    ? `https://github.com/${product.repo}`
    : action && /^https:\/\/github\.com\/[^/]+\/[^/#?]+\/?$/.test(action)
      ? action
      : undefined;
  const app = {
    "@type": "SoftwareApplication",
    name: copy.title,
    description: copy.description,
    inLanguage: locale === "zh" ? "zh-CN" : "en",
    applicationCategory: product.schema.category,
    // Derived from \`platforms\`, the one place a product says where it runs.
    operatingSystem: platformLabels(product, "en").join(", ") || "Cross-platform",
    url: absoluteUrl(path),
    // Every product is free. A store listing installs and a release downloads;
    // a source-only product's repository is only its sameAs, never a download.
    ...(product.price === "unannounced" ? {} : { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }),
    author: { "@type": "Person", name: "hxddh", url: site.github },
    ...(version ? { softwareVersion: version.replace(/^v/, "") } : {}),
    ...(action?.includes("chromewebstore.google.com") ? { installUrl: action } : {}),
    ...(action && /\/releases(\/|$)/.test(action) ? { downloadUrl: action } : {}),
    ...(repoUrl ? { sameAs: repoUrl } : {}),
  };
  const faqPage = faq && {
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.title,
      acceptedAnswer: { "@type": "Answer", text: plainText([item.body, ...(item.steps ?? [])].join(" ")) },
    })),
  };
  return { "@context": "https://schema.org", "@graph": faqPage ? [app, faqPage] : [app] };
}

export function productPage(product: Product, locale: Locale): ProductPageModel {
  const version = versionOf(product.slug);
  const copy = product[locale];
  const words = ui[locale];
  const family = familyFor(product.slug, locale);
  const famId = familyIdFor(product.slug);
  const path = pathFor(locale, product.slug);
  const alternatePath = pathFor(otherLocale(locale), product.slug);
  const mdPath = markdownPath(locale, product.slug);
  // The local nav holds at most four links, in page order (ProductPage): the
  // demo, the feature list, Where it fits, Get started, the FAQ. Get started
  // and FAQ always stay; the others fill the remaining places in that order.
  const sectionItem = (section: (typeof copy.sections)[number]) => ({
    id: section.id,
    label: section.nav ?? ("label" in section ? section.label : section.title),
  });
  const ofKind = (...kinds: string[]) => copy.sections.filter((section) => kinds.includes(section.kind));
  const start = copy.commands ? [{ id: "start", label: copy.commands.title }] : [];
  const faq = ofKind("faq").map(sectionItem);
  const others = ofKind("demo", "cards", "fit")
    .map(sectionItem)
    .slice(0, maxNavLinks - start.length - faq.length);
  const navItems = [...others, ...start, ...faq];
  const install = installCommands(product, locale).map((item) => ({
    ...item,
    tabLabel:
      item.on.length > 0
        ? item.on.map((id) => words.platforms[id as Platform["id"]]?.name ?? id).join(" · ")
        : words.productV9.installAllLabel,
  }));
  return {
    kind: "product",
    locale,
    slug: product.slug,
    line: product.line,
    current: product.slug,
    path,
    alternatePath,
    seo: buildSeo({
      title: pageTitle(copy.title),
      description: copy.description,
      path,
      alternatePath,
      locale,
      ogImage: product.og,
      structuredData: productStructuredData(product, copy, path, locale, version),
    }),
    language: languageLink(locale, alternatePath),
    copy,
    icon: product.icon,
    markdownPath: mdPath,
    install,
    agentConnect: buildAgentConnect(product, copy, locale, mdPath),
    kitLink: famId
      ? {
          label: words.productV9.kitBackLink[famId],
          href: pathFor(locale, `kits/${words.kits.items[famId].slug}`),
        }
      : undefined,
    facts: productFacts(product, locale),
    firstOpen: firstOpenLines(product, locale),
    downloadsRelease: !copy.primaryCta.soon && Boolean(version) && /\/releases/.test(copy.primaryCta.href),
    sectionIndex: product.sectionIndex,
    navItems,
    family,
    related: family ? undefined : relatedFor(product, locale),
    primaryCta: copy.primaryCta.soon ? undefined : copy.primaryCta.href,
    expectedText: [copy.headline, copy.primaryCta.label],
  };
}
