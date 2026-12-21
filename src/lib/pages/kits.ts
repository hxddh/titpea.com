// Workflow Kits pages (/kits/, /kits/s3-triage/, /kits/coding-agents/ and /zh/ twins).
// Derived from familyMembers, workflows, products, and ui[locale].kits.
import { products } from "../../content/products";
import { familyMembers, site, ui, workflows } from "../../content/site";
import { type FamilyId, type Locale } from "../../content/schema";
import { otherLocale, pathFor, versionOf } from "./shared";
import { type PageLanguageLink, type PageSeo, buildSeo, languageLink } from "./seo";
import { markdownPath } from "./machine";

export const kitFamilies: FamilyId[] = ["s3", "agents"];

export type KitSummaryCard = {
  id: FamilyId;
  slug: string;
  title: string;
  headline: string;
  lead: string;
  href: string;
  countLabel: string;
  tools: Array<{ slug: string; name: string; icon: string }>;
};

export type KitsIndexPageModel = {
  kind: "kits";
  locale: Locale;
  current: "kits";
  path: string;
  alternatePath: string;
  seo: PageSeo;
  language: PageLanguageLink;
  eyebrow: string;
  headline: string;
  lead: string;
  openKit: string;
  kits: KitSummaryCard[];
  expectedText: string[];
};

export type KitToolStep = {
  index: string;
  slug: string;
  name: string;
  icon: string;
  role: string;
  summary: string;
  version?: string;
  href: string;
  markdownHref: string;
  agentTag?: string;
};

export type KitHandoff = {
  title: string;
  steps: Array<{
    name: string;
    icon: string;
    href: string;
    note: string;
    hands?: string;
  }>;
};

export type KitDetailPageModel = {
  kind: "kit";
  id: FamilyId;
  slug: string;
  locale: Locale;
  current: "kits";
  path: string;
  alternatePath: string;
  seo: PageSeo;
  language: PageLanguageLink;
  eyebrow: string;
  backHref: string;
  backLabel: string;
  title: string;
  headline: string;
  lead: string;
  whenTitle: string;
  whenPoints: string[];
  stepsTitle: string;
  tools: KitToolStep[];
  handoffsTitle: string;
  handoffs: KitHandoff[];
  agentSetupTitle: string;
  agentSetupLead: string;
  setupLabel: string;
  setupCode: string;
  markdownTwinLabel: string;
  copy: { copy: string; copied: string; failed: string };
  expectedText: string[];
};

export function kitSlugFor(id: FamilyId): string {
  return ui.en.kits.items[id].slug;
}

export function kitFamilyBySlug(slug: string): FamilyId | undefined {
  return kitFamilies.find((id) => kitSlugFor(id) === slug);
}

export function kitsIndexPage(locale: Locale): KitsIndexPageModel {
  const words = ui[locale];
  const cfg = words.kits;
  const path = pathFor(locale, "kits");
  const alternatePath = pathFor(otherLocale(locale), "kits");
  const kits: KitSummaryCard[] = kitFamilies.map((id) => {
    const item = cfg.items[id];
    const slugs = familyMembers[id];
    return {
      id,
      slug: item.slug,
      title: item.title,
      headline: item.headline,
      lead: item.lead,
      href: pathFor(locale, `kits/${item.slug}`),
      countLabel: words.homeV9.toolCount.replace("{count}", String(slugs.length)),
      tools: slugs.map((slug) => {
        const product = products.find((p) => p.slug === slug)!;
        return { slug, name: product[locale].title, icon: product.icon };
      }),
    };
  });
  return {
    kind: "kits",
    locale,
    current: "kits",
    path,
    alternatePath,
    seo: buildSeo({
      title: cfg.metaTitle,
      description: cfg.description,
      path,
      alternatePath,
      locale,
      ogImage: site.og.home,
    }),
    language: languageLink(locale, alternatePath),
    eyebrow: cfg.eyebrow,
    headline: cfg.headline,
    lead: cfg.lead,
    openKit: cfg.openKit,
    kits,
    expectedText: [cfg.headline, kits[0].title],
  };
}

export function kitDetailPage(id: FamilyId, locale: Locale): KitDetailPageModel {
  const words = ui[locale];
  const cfg = words.kits;
  const item = cfg.items[id];
  const familyCopy = words.families[id];
  const slugs = familyMembers[id];
  const path = pathFor(locale, `kits/${item.slug}`);
  const alternatePath = pathFor(otherLocale(locale), `kits/${item.slug}`);

  const tools: KitToolStep[] = slugs.map((slug, idx) => {
    const product = products.find((p) => p.slug === slug)!;
    const access = product.agentAccess?.[0];
    return {
      index: String(idx + 1).padStart(2, "0"),
      slug,
      name: product[locale].title,
      icon: product.icon,
      role: familyCopy.roles[slug],
      summary: product[locale].summary,
      version: versionOf(slug),
      href: pathFor(locale, slug),
      markdownHref: markdownPath(locale, slug),
      agentTag: access ? words.agentKinds[access.kind] : undefined,
    };
  });

  const slugSet = new Set(slugs);
  const handoffs: KitHandoff[] = workflows
    .filter((wf) => wf.steps.some((step) => slugSet.has(step.slug)))
    .map((wf) => ({
      title: words.workflows[wf.id].title,
      steps: wf.steps.map((step, idx) => {
        const product = products.find((p) => p.slug === step.slug)!;
        return {
          name: product[locale].title,
          icon: product.icon,
          href: pathFor(locale, step.slug),
          note: words.workflows[wf.id].steps[idx],
          hands: step.hands ? words.handoff.replace("{format}", step.hands) : undefined,
        };
      }),
    }));

  return {
    kind: "kit",
    id,
    slug: item.slug,
    locale,
    current: "kits",
    path,
    alternatePath,
    seo: buildSeo({
      title: item.metaTitle,
      description: item.description,
      path,
      alternatePath,
      locale,
      ogImage: site.og.home,
    }),
    language: languageLink(locale, alternatePath),
    eyebrow: cfg.eyebrow,
    backHref: pathFor(locale, "kits"),
    backLabel: cfg.navLabel,
    title: item.title,
    headline: item.headline,
    lead: item.lead,
    whenTitle: item.whenTitle,
    whenPoints: item.whenPoints,
    stepsTitle: cfg.stepsTitle,
    tools,
    handoffsTitle: cfg.handoffsTitle,
    handoffs,
    agentSetupTitle: cfg.agentSetupTitle,
    agentSetupLead: cfg.agentSetupLead,
    setupLabel: item.setupLabel,
    setupCode: item.setupCode,
    markdownTwinLabel: cfg.markdownTwin,
    copy: { copy: words.copy, copied: words.copied, failed: words.copyFailed },
    expectedText: [item.headline, tools[0].name],
  };
}
