// Releases: the latest release per product with earlier ones, the undated list, and the Atom feed.
import { headingText } from "../heading";
import { products } from "../../content/products";
import { absoluteUrl, site, ui } from "../../content/site";
import { type Locale } from "../../content/schema";
import { formatDate, otherLocale, pathFor, releaseTags, releasedOf, versionOf } from "./shared";
import { type PageLanguageLink, type PageSeo, buildSeo, languageLink } from "./seo";

export type ReleaseItem = {
  name: string;
  href: string;
  icon: string;
  version: string;
  released?: string;
  /** Machine-readable publish date (YYYY-MM-DD). */
  published?: string;
  /** A hand-written one-line summary (releaseHighlights) for this tag, or none. */
  summary?: string;
  /**
   * What changed, from the product's hand-written highlights, in both languages
   * or neither. Until a new tag has its own, the last ones stand under the tag
   * they describe (`itemsVersion`), never lines quoted raw from GitHub.
   */
  items: string[];
  /** The earlier release `summary` and `items` describe, when the current one has none yet. */
  itemsVersion?: string;
  /** The release's full notes on GitHub, or an extension's store page, and what to call the link. */
  notesUrl: string;
  notesLabel: string;
  /** Up to four releases before this one, newest first: tag and date only. */
  earlier: Array<{ version: string; published: string; released?: string }>;
};

/** Every product with a release, newest first, each with one highlight in the page's language or none. */
export function releaseItems(locale: Locale): ReleaseItem[] {
  return products
    .filter((product) => releaseTags[product.slug])
    .sort((a, b) => (releaseTags[b.slug]?.published ?? "").localeCompare(releaseTags[a.slug]?.published ?? ""))
    .map((product) => {
      const release = releaseTags[product.slug];
      const highlights = product[locale].releaseHighlights;
      const items = highlights?.items.slice(0, 4) ?? [];
      const summary = highlights?.summary;
      return {
        name: product[locale].title,
        href: pathFor(locale, product.slug),
        icon: product.icon,
        version: release.version,
        released: releasedOf(product.slug, locale),
        published: release.published,
        summary,
        items,
        itemsVersion: highlights && highlights.version !== release.version ? highlights.version : undefined,
        notesUrl: notesUrlOf(product.slug),
        notesLabel: notesLabelOf(product.slug, locale),
        earlier: (release.history ?? [])
          .filter((entry) => entry.version !== release.version)
          .slice(0, 4)
          .map((entry) => ({
            version: entry.version,
            published: entry.published,
            released: formatDate(entry.published, locale),
          })),
      };
    });
}

/** A product without synced releases: the version its own file states, if any, and no date. */
export type UndatedReleaseItem = { name: string; href: string; icon: string; version?: string };

function undatedReleaseItems(locale: Locale): UndatedReleaseItem[] {
  return products
    .filter((product) => !releaseTags[product.slug])
    .map((product) => ({
      name: product[locale].title,
      href: pathFor(locale, product.slug),
      icon: product.icon,
      version: versionOf(product.slug),
    }));
}

/** The product's hand-written highlights, only while they describe its current release. */
export function currentHighlights(product: (typeof products)[number], locale: Locale) {
  const highlights = product[locale].releaseHighlights;
  return highlights && highlights.version === versionOf(product.slug) ? highlights : undefined;
}

/** Where a release's full notes are: its GitHub release, its PyPI page, or an extension's store page. */
export function notesUrlOf(slug: string): string {
  const release = releaseTags[slug];
  if (release.pypi) return `https://pypi.org/project/${release.pypi}/${release.version.replace(/^v/, "")}/`;
  if (release.chrome) return `https://chromewebstore.google.com/detail/${release.chrome}`;
  return (
    release.notes?.url ?? `https://github.com/${release.repo}/releases/tag/${release.tagPrefix ?? ""}${release.version}`
  );
}

/** What the link to `notesUrlOf` is called: a store page holds no notes. */
export const notesLabelOf = (slug: string, locale: Locale) =>
  releaseTags[slug].chrome ? ui[locale].storePage : ui[locale].releaseNotes;

export type ReleasesPageModel = {
  kind: "releases";
  locale: Locale;
  current: "releases";
  path: string;
  alternatePath: string;
  seo: PageSeo;
  language: PageLanguageLink;
  hero: { eyebrow: string; title: string; lead: string };
  earlierLabel: string;
  changedInLabel: string;
  /** Every product with a GitHub release, newest first. */
  items: ReleaseItem[];
  undated: { title: string; sub: string; items: UndatedReleaseItem[] };
  feed: { label: string; href: string };
  expectedText: string[];
};

export function releasesPage(locale: Locale): ReleasesPageModel {
  const copy = ui[locale];
  const path = pathFor(locale, "releases");
  const alternatePath = pathFor(otherLocale(locale), "releases");
  const items = releaseItems(locale);
  return {
    kind: "releases",
    locale,
    current: "releases",
    path,
    alternatePath,
    seo: buildSeo({
      title: copy.releasesMetaTitle,
      description: copy.releasesDescription,
      path,
      alternatePath,
      locale,
      ogImage: site.og.home,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: copy.releasesMetaTitle,
        url: absoluteUrl(path),
        inLanguage: locale === "zh" ? "zh-CN" : "en",
        description: copy.releasesDescription,
      },
    }),
    language: languageLink(locale, alternatePath),
    hero: { eyebrow: site.brand, title: copy.releasesHeadline, lead: copy.releasesLead },
    earlierLabel: copy.releasesEarlier,
    changedInLabel: copy.releasesChangedIn,
    items,
    undated: { title: copy.releasesUndatedTitle, sub: copy.releasesUndatedSub, items: undatedReleaseItems(locale) },
    feed: { label: copy.aboutFeed, href: "/releases.xml" },
    expectedText: [
      copy.releasesHeadline,
      copy.releasesLead,
      // The heading as the page sets it: a label, without its closing period.
      headingText(copy.releasesUndatedTitle),
      ...(items.some((item) => item.earlier.length > 0) ? [copy.releasesEarlier] : []),
    ],
  };
}

export type FeedEntry = {
  slug: string;
  name: string;
  version: string;
  published: string;
  pageUrl: string;
  notesUrl: string;
  notesLabel: string;
  /** When the entry last changed: the release, or its highlights if written later. */
  updated: string;
  summary: string;
  /** The release's own summary (its highlights), when it has one. */
  releaseSummary?: string;
  items: string[];
};

/**
 * The day a product's release entry last changed: its release, or the day its
 * highlights for that release were written, if later. The feed's <updated>
 * and the sitemap's <lastmod> both read it here.
 */
export function updatedOf(slug: string): string | undefined {
  const published = releaseTags[slug]?.published;
  if (!published) return undefined;
  const product = products.find((item) => item.slug === slug);
  const written = product && currentHighlights(product, "en")?.written;
  return written && written > published ? written : published;
}

/** The latest such day anywhere: when Home and Releases last changed. */
export const newestUpdate = () =>
  products
    .map((product) => updatedOf(product.slug) ?? "")
    .sort()
    .at(-1) || undefined;

/** Every product with a synced release, most recently changed first, for /releases.xml. */
export const feedEntries = (): FeedEntry[] =>
  products
    .filter((product) => releaseTags[product.slug]?.published)
    .map((product) => {
      const release = releaseTags[product.slug];
      const highlights = currentHighlights(product, "en");
      return {
        slug: product.slug,
        name: product.en.title,
        version: release.version,
        published: release.published!,
        updated: updatedOf(product.slug)!,
        pageUrl: absoluteUrl(pathFor("en", product.slug)),
        notesUrl: notesUrlOf(product.slug),
        notesLabel: notesLabelOf(product.slug, "en"),
        summary: product.en.summary,
        releaseSummary: highlights?.summary,
        items: highlights?.items ?? [],
      };
    })
    // Readers list entries by <updated>, so the feed does too; a tie keeps the newer release first.
    .sort((a, b) => b.updated.localeCompare(a.updated) || b.published.localeCompare(a.published));
