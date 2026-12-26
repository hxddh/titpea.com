// Shared by every page model: paths, titles, release tags and dates, and the
// checks that both languages show the same things.
import releases from "../../content/releases.json";
import { products } from "../../content/products";
import { about, site } from "../../content/site";
import { type Locale, type Product } from "../../content/schema";

export type CurrentPage = "home" | "about" | "releases" | "privacy" | (string & {});

// A field that one language has must exist in the other: the two pages
// differ in words, never in what they show.
for (const product of products) {
  for (const field of ["privacy", "releaseHighlights", "stack"] as const) {
    if (Boolean(product.en[field]) !== Boolean(product.zh[field]))
      throw new Error(`${product.slug}: ${field} is set in one language only`);
  }
  if (product.en.privacy.network !== product.zh.privacy.network)
    throw new Error(`${product.slug}: privacy.network differs between languages`);
  if (product.en.releaseHighlights?.version !== product.zh.releaseHighlights?.version)
    throw new Error(`${product.slug}: releaseHighlights name different tags in the two languages`);
}
if (Boolean(about.person.en) !== Boolean(about.person.zh))
  throw new Error("site.ts: about.person is set in one language only");

/** Only the link: the site never quotes GitHub's text (releaseHighlights are written by hand). */
export type ReleaseNotes = { url: string };
/** One of a repository's last releases (scripts/sync-releases.mjs); the title is stored, never shown. */
type ReleaseHistoryEntry = { version: string; published: string; title: string };
export const releaseTags = releases as Record<
  string,
  {
    /** One source: a GitHub repository, a PyPI project (`pypi`) or a Chrome Web Store extension id (`chrome`). */
    repo?: string;
    pypi?: string;
    chrome?: string;
    /** A tag prefix for a repository that ships more than one product (`lenslet-`). */
    tagPrefix?: string;
    version: string;
    published?: string;
    /** The older release GitHub marks as "Latest", while it does (sync-releases.mjs). */
    markedLatest?: string;
    notes?: ReleaseNotes;
    history?: ReleaseHistoryEntry[];
  }
>;

/**
 * The current version of a product, from one place: its synced release
 * (releases.json: GitHub, PyPI or the Chrome Web Store), or the `version` its file states when no
 * release is synced. Every page that shows a version reads it here.
 */
export const versionOf = (slug: string): string | undefined =>
  releaseTags[slug]?.version ?? products.find((product) => product.slug === slug)?.version;

/**
 * A product's copy with its download link resolved: `/releases/latest` opens
 * whatever GitHub marks, so while that is an older release the link names the
 * current one. Every view reads the copy here.
 */
export function productCopy(product: Product, locale: Locale) {
  const copy = product[locale];
  const release = releaseTags[product.slug];
  const latest = `https://github.com/${product.repo}/releases/latest`;
  if (!release?.markedLatest || !release.notes || copy.primaryCta.href !== latest) return copy;
  return { ...copy, primaryCta: { ...copy.primaryCta, href: release.notes.url } };
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** The latest release's publish date, written out for the locale ("Sep 4, 2026" / "2026年9月4日"). */
export function releasedOf(slug: string, locale: Locale): string | undefined {
  return formatDate(releaseTags[slug]?.published, locale);
}

export function pathFor(locale: Locale, slug?: string) {
  const prefix = locale === "zh" ? "/zh" : "";
  return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export const otherLocale = (locale: Locale): Locale => (locale === "zh" ? "en" : "zh");
export const pageTitle = (title: string) => (title === site.brand ? title : `${title} — ${site.brand}`);

/** Copy without its `code` markers, for structured data and meta text. */
export const plainText = (text: string) => text.replaceAll("`", "");

/** "Oct 17, 2026" / "2026年10月17日" from a YYYY-MM-DD date. */
export function formatDate(date: string | undefined, locale: Locale) {
  const match = date?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return undefined;
  const [, year, month, day] = match.map(Number);
  return locale === "zh" ? `${year}年${month}月${day}日` : `${months[month - 1]} ${day}, ${year}`;
}
