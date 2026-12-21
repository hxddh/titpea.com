// The site as text for coding agents and other programs: each product's page
// as Markdown, /llms.txt (the index agents look for), /llms-full.txt and
// /catalog.json. Every line is derived from the same product files, site copy
// and release tags as the HTML pages, so nothing here is written twice.
import { products } from "../../content/products";
import { absoluteUrl, familyMembers, site, ui, workflows } from "../../content/site";
import { lines, type Locale, type Product } from "../../content/schema";
import { pathFor, releaseTags, versionOf } from "./shared";
import { firstOpenLines, productFacts } from "./facts";
import { familyFor } from "./catalog";
import { currentHighlights, newestUpdate, updatedOf } from "./releases";

/** Where a product's Markdown page is: its page's path without the slash, plus `.md`. */
export const markdownPath = (locale: Locale, slug: string) => `${pathFor(locale, slug).replace(/\/$/, "")}.md`;

const absolute = (href: string) => (href.startsWith("/") ? absoluteUrl(href) : href);
const list = (items: string[], locale: Locale) => items.join(locale === "zh" ? "、" : ", ");
const sentence = (text: string, locale: Locale) =>
  /[.。!?！？]$/.test(text) ? text : `${text}${locale === "zh" ? "。" : "."}`;
const colon = (locale: Locale) => (locale === "zh" ? "：" : ": ");
const aside = (text: string, locale: Locale) => (locale === "zh" ? `（${text}）` : ` (${text})`);

/** The commands that install a product, each with the platforms it works on (none: wherever the product runs). */
export function installCommands(product: Product, locale: Locale) {
  return (product[locale].commands?.items ?? []).flatMap((item) =>
    item.install ? [{ comment: item.comment, command: item.command, on: item.install.on ?? [] }] : [],
  );
}

/** One line per way an agent drives the product: "MCP server: `corecut mcp`". */
const agentLines = (product: Product, locale: Locale) =>
  (product.agentAccess ?? []).map(
    (access) => `${ui[locale].agentKinds[access.kind]}${access.command ? `${colon(locale)}\`${access.command}\`` : ""}`,
  );

/** A product's page as Markdown: the facts, then the same sections in the same order. */
export function productMarkdown(product: Product, locale: Locale): string {
  const copy = product[locale];
  const words = ui[locale];
  const labels = words.markdown;
  const facts = productFacts(product, locale);
  const version = versionOf(product.slug);
  const published = releaseTags[product.slug]?.published;
  const repoUrl = product.repo ? `https://github.com/${product.repo}` : undefined;
  const out: string[] = [`# ${copy.title}`, "", `> ${copy.summary}`, "", copy.description, ""];

  const fact = (label: string, value?: string) => value && out.push(`- ${label}${colon(locale)}${value}`);
  fact(labels.kind, facts.kind);
  fact(labels.platforms, facts.platforms.length > 0 ? list(facts.platforms, locale) : undefined);
  fact(labels.license, product.license);
  fact(
    labels.version,
    version && (published ? `${version}${aside(`${labels.released} ${published}`, locale)}` : version),
  );
  const dash = locale === "zh" ? "——" : " — ";
  fact(labels.network, `${words.privacyLevels[copy.privacy.network]}${dash}${copy.privacy.networkNote}`);
  fact(labels.stays, copy.privacy.stays);
  if (copy.privacy.policy) fact(copy.privacy.policy.label, absolute(copy.privacy.policy.href));
  fact(copy.primaryCta.label, copy.primaryCta.soon ? undefined : absolute(copy.primaryCta.href));
  fact(copy.secondaryCta.label, absolute(copy.secondaryCta.href));
  fact(labels.page, absoluteUrl(pathFor(locale, product.slug)));
  if (repoUrl && ![copy.primaryCta.href, copy.secondaryCta.href].some((href) => href.replace(/\/$/, "") === repoUrl))
    fact(labels.source, repoUrl);

  if (copy.visual.kind === "screenshot") {
    const { image, asOf } = copy.visual;
    const captured = asOf && asOf !== version ? aside(labels.capturedAt.replace("{version}", asOf), locale) : "";
    out.push("", `![${image.alt}](${absoluteUrl(image.src)})`, "", `${copy.visual.caption ?? ""}${captured}`.trim());
  }

  const agents = agentLines(product, locale);
  if (agents.length > 0) out.push("", `## ${labels.agents}`, "", ...agents.map((line) => `- ${line}`));

  if (copy.commands) {
    out.push("", `## ${copy.commands.title}`);
    if (copy.commands.sub) out.push("", copy.commands.sub);
    for (const item of copy.commands.items)
      out.push("", `${item.comment}${colon(locale).trim()}`, "", "```sh", item.command, "```");
  }

  for (const section of copy.sections) {
    if (section.kind === "cards") {
      out.push("", `## ${section.label}`, "");
      for (const card of section.items) {
        const link = card.link ? ` [${card.link.label}](${absolute(card.link.href)})` : "";
        out.push(`- **${card.title}**${colon(locale)}${card.body}${link}`);
      }
    } else if (section.kind === "fit") {
      out.push("", `## ${section.label}`, "");
      if (section.sub) out.push(section.sub, "");
      for (const row of section.rows) {
        const link = row.link ? ` [${row.link.label}](${absolute(row.link.href)})` : "";
        out.push(`- **${row.scenario}**${colon(locale)}${row.fit} (${row.alternative}${link})`);
      }
    } else if (section.kind === "demo") {
      out.push("", `## ${section.title}`, "", section.body);
    }
  }
  for (const section of copy.sections) {
    if (section.kind !== "faq") continue;
    out.push("", `## ${section.label}`);
    for (const item of section.items) {
      out.push("", `### ${item.title}`, "", item.body);
      if (item.steps) out.push("", ...item.steps.map((step) => `- ${step}`));
    }
  }

  const firstOpen = firstOpenLines(product, locale);
  if (firstOpen) out.push("", `## ${labels.firstOpen}`, "", ...firstOpen.lines.map((line) => `- ${line}`));

  const highlights = currentHighlights(product, locale);
  if (highlights) {
    out.push("", `## ${labels.changed.replace("{version}", highlights.version)}`, "");
    if (highlights.summary) out.push(highlights.summary, "");
    out.push(...highlights.items.map((item) => `- ${item}`));
  }

  const family = familyFor(product.slug, locale);
  if (family) {
    out.push("", `## ${labels.family}${colon(locale)}${family.title}`, "");
    for (const member of family.members) {
      const name = member.current ? member.name : `[${member.name}](${absoluteUrl(markdownPath(locale, member.slug))})`;
      out.push(`- ${name}${colon(locale)}${member.role}`);
    }
  }

  const handoffs = workflows.filter((workflow) => workflow.steps.some((step) => step.slug === product.slug));
  if (handoffs.length > 0) {
    out.push("", `## ${labels.workflows}`, "");
    for (const workflow of handoffs) out.push(`- ${workflowLine(workflow.id, locale)}`);
  }
  return `${out.join("\n")}\n`;
}

/** "Audit a large bucket: [s3-turbo-list](…) (hands on Parquet) → [Storage Agent](…)". */
function workflowLine(id: (typeof workflows)[number]["id"], locale: Locale) {
  const workflow = workflows.find((item) => item.id === id)!;
  const words = ui[locale];
  const steps = workflow.steps.map((step) => {
    const product = products.find((item) => item.slug === step.slug)!;
    const link = `[${product[locale].title}](${absoluteUrl(markdownPath(locale, step.slug))})`;
    return step.hands ? `${link} (${words.handoff.replace("{format}", step.hands)})` : link;
  });
  return `${words.workflows[id].title}${colon(locale)}${steps.join(" → ")}`;
}

/** /llms.txt: the site in the shape llmstxt.org describes, in English. */
export function llmsTxt(): string {
  const words = ui.en;
  const out: string[] = [
    `# ${site.brand}`,
    "",
    `> ${words.homeDescription}`,
    "",
    `${words.homeLead} Every product below links to its page as Markdown, with the same facts and sections as its HTML page, generated from the same source. Chinese pages add \`/zh\` to the path (${absoluteUrl(markdownPath("zh", products[0].slug))}).`,
  ];
  for (const line of lines) {
    out.push("", `## ${words.groups[line]}`, "");
    for (const product of products.filter((item) => item.line === line)) {
      const facts = productFacts(product, "en");
      const where = [facts.kind, list(facts.platforms, "en"), versionOf(product.slug)].filter(Boolean).join(" · ");
      out.push(
        `- [${product.en.title}](${absoluteUrl(markdownPath("en", product.slug))}): ${sentence(product.en.summary, "en")} (${where})`,
      );
    }
  }
  out.push("", `## ${words.markdown.agents}`, "");
  for (const product of products.filter((item) => item.agentAccess?.length)) {
    out.push(
      `- [${product.en.title}](${absoluteUrl(markdownPath("en", product.slug))}): ${agentLines(product, "en").join("; ")}`,
    );
  }
  for (const [id, members] of Object.entries(familyMembers) as Array<[keyof typeof familyMembers, string[]]>) {
    const family = words.families[id];
    out.push("", `## ${words.jobsTitle}: ${family.title}`, "");
    for (const slug of members) {
      const product = products.find((item) => item.slug === slug)!;
      out.push(`- ${family.roles[slug]}: [${product.en.title}](${absoluteUrl(markdownPath("en", slug))})`);
    }
  }
  out.push("", `## ${words.handoffsTitle}`, "", ...workflows.map((workflow) => `- ${workflowLine(workflow.id, "en")}`));
  out.push(
    "",
    "## Optional",
    "",
    `- [Workflow Kits](${absoluteUrl(pathFor("en", "kits"))}): end-to-end guides for the S3 Triage Kit and Coding-Agent Cockpit`,
    `- [Everything in one file](${absoluteUrl("/llms-full.txt")}): every product page above as Markdown, in site order`,
    `- [Catalog](${absoluteUrl("/catalog.json")}): every product's facts as JSON, in both languages`,
    `- [Releases feed](${absoluteUrl("/releases.xml")}): Atom, the latest release of each product`,
    `- [Privacy](${absoluteUrl(pathFor("en", "privacy"))}): which tools go online, when, and where data stays`,
  );
  return `${out.join("\n")}\n`;
}

/** /llms-full.txt: the index, then every English product page as Markdown. */
export const llmsFullTxt = () =>
  [llmsTxt(), ...products.map((product) => productMarkdown(product, "en"))].join("\n---\n\n");

/** /catalog.json: the catalog as data, both languages side by side. */
export function catalogJson() {
  const both = <T>(pick: (locale: Locale) => T) => ({ en: pick("en"), zh: pick("zh") });
  return {
    site: site.baseUrl,
    updated: newestUpdate(),
    index: absoluteUrl("/llms.txt"),
    products: products.map((product) => ({
      slug: product.slug,
      line: product.line,
      type: product.type,
      name: both((locale) => product[locale].title),
      summary: both((locale) => product[locale].summary),
      kind: both((locale) => ui[locale].kinds[product.type]),
      platforms: product.platforms,
      license: product.license ?? null,
      version: versionOf(product.slug) ?? null,
      published: releaseTags[product.slug]?.published ?? null,
      updated: updatedOf(product.slug) ?? null,
      network: product.en.privacy.network,
      page: both((locale) => absoluteUrl(pathFor(locale, product.slug))),
      markdown: both((locale) => absoluteUrl(markdownPath(locale, product.slug))),
      repo: product.repo ? `https://github.com/${product.repo}` : null,
      get: product.en.primaryCta.soon ? null : absolute(product.en.primaryCta.href),
      install: installCommands(product, "en").map(({ command, on }) => ({ command, on })),
      agentAccess: product.agentAccess ?? [],
    })),
  };
}
