// Product pages: copy with its synced version, structured data, local nav.
import { absoluteUrl, site, ui } from "../../content/site";
import { type Line, type Locale, type Platform, type Product, type ProductCopy } from "../../content/schema";
import { otherLocale, pageTitle, pathFor, plainText, productCopy, versionOf } from "./shared";
import { type PageLanguageLink, type PageSeo, buildSeo, languageLink } from "./seo";
import { maxNavLinks } from "./nav";
import { type CatalogItem, type Family, familyFor, relatedFor } from "./catalog";
import { firstOpenLines, intelRelease, platformLabels, productFacts, type ProductFacts } from "./facts";
import { installCommands, markdownPath } from "./machine";

export type ProductAgentEntry = {
  heading: string;
  comment: string;
  command: string;
  markdownHref: string;
  markdownLabel: string;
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
  /** Copyable coding-agent entry derived from `product.agentAccess` and the Markdown twin. */
  agentEntry?: ProductAgentEntry;
  /** Platforms, stack, licence and version, from the catalog and releases.json. */
  facts: ProductFacts;
  /** The first-open guide beside the download, for an unnotarized build. */
  firstOpen?: { summary: string; lines: string[] };
  /** The last release for Intel Macs, when the current one needs Apple silicon. */
  intel?: { text: string; label: string; href: string };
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
    // Derived from `platforms`, the one place a product says where it runs.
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

function buildAgentEntry(product: Product, locale: Locale, mdPath: string): ProductAgentEntry | undefined {
  const primary = product.agentAccess?.[0];
  if (!primary) return undefined;
  const words = ui[locale];
  if (primary.kind === "mcp" && primary.command) {
    const name = product.slug === "storage-agent-workbench" ? "storage-agent" : product.slug;
    return {
      heading: words.productAgent.heading,
      comment: words.productAgent.mcpComment,
      command: `claude mcp add ${name} -- ${primary.command}`,
      markdownHref: mdPath,
      markdownLabel: words.productAgent.mdLink,
    };
  }
  const kindLabel = words.agentKinds[primary.kind];
  const comment = primary.command
    ? words.productAgent.cliComment.replace("{kind}", kindLabel).replace("{command}", primary.command)
    : words.productAgent.mdComment.replace("{kind}", kindLabel);
  return {
    heading: words.productAgent.heading,
    comment,
    command: `curl -s ${absoluteUrl(mdPath)}`,
    markdownHref: mdPath,
    markdownLabel: words.productAgent.mdLink,
  };
}

export function productPage(product: Product, locale: Locale): ProductPageModel {
  const version = versionOf(product.slug);
  const copy = productCopy(product, locale);
  const words = ui[locale];
  const family = familyFor(product.slug, locale);
  const path = pathFor(locale, product.slug);
  const alternatePath = pathFor(otherLocale(locale), product.slug);
  const mdPath = markdownPath(locale, product.slug);
  // The local nav holds at most four links, in page order (ProductPage): the
  // demo, the feature list, Get started, the FAQ. Get started
  // and FAQ always stay; the others fill the remaining places in that order.
  const sectionItem = (section: (typeof copy.sections)[number]) => ({
    id: section.id,
    label: section.nav ?? ("label" in section ? section.label : section.title),
  });
  const ofKind = (...kinds: string[]) => copy.sections.filter((section) => kinds.includes(section.kind));
  const start = copy.commands ? [{ id: "start", label: copy.commands.title }] : [];
  const faq = ofKind("faq").map(sectionItem);
  const others = ofKind("demo", "cards")
    .map(sectionItem)
    .slice(0, maxNavLinks - start.length - faq.length);
  const navItems = [...others, ...start, ...faq];
  const install = installCommands(product, locale).map((item) => ({
    ...item,
    tabLabel:
      item.on.length > 0
        ? item.on.map((id) => words.platforms[id as Platform["id"]]?.name ?? id).join(" / ")
        : words.installTabs.anyOs,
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
    agentEntry: buildAgentEntry(product, locale, mdPath),
    facts: productFacts(product, locale),
    firstOpen: firstOpenLines(product, locale),
    intel: intelRelease(product, locale),
    downloadsRelease: !copy.primaryCta.soon && Boolean(version) && /\/releases/.test(copy.primaryCta.href),
    sectionIndex: product.sectionIndex,
    navItems,
    family,
    related: family ? undefined : relatedFor(product, locale),
    primaryCta: copy.primaryCta.soon ? undefined : copy.primaryCta.href,
    expectedText: [copy.headline, copy.primaryCta.label],
  };
}
