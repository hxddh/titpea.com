// The facts every view of a product shares: where it runs, what kind of thing
// it is, its licence and its version. Product page, Home, menus and Releases
// read them here, so no page words them on its own.
import { ui } from "../../content/site";
import { platformOrder, type Locale, type Product } from "../../content/schema";
import { releaseTags, versionOf } from "./shared";

export type PlatformId = Product["platforms"][number]["id"];

/** The platforms in the site's one order, each named for the locale ("macOS 14+ (Apple silicon)"). */
export function platformLabels(product: Product, locale: Locale): string[] {
  const names = ui[locale].platforms;
  return [...product.platforms]
    .sort((a, b) => platformOrder.indexOf(a.id) - platformOrder.indexOf(b.id))
    .map((platform) => {
      const name = platform.min ? names[platform.id].min.replace("{min}", platform.min) : names[platform.id].name;
      return platform.intel === undefined ? name : ui[locale].intel.chip.replace("{name}", name);
    });
}

/** The last release an Intel Mac can run, for a product that has moved on to Apple silicon. */
export function intelRelease(
  product: Product,
  locale: Locale,
): { text: string; label: string; href: string } | undefined {
  const tag = product.platforms.find((platform) => platform.intel)?.intel;
  if (!tag) return undefined;
  const copy = ui[locale].intel;
  const { repo, tagPrefix = "" } = releaseTags[product.slug] ?? {};
  return {
    text: copy.text,
    label: copy.label.replace("{version}", tag),
    href: `https://github.com/${repo ?? product.repo}/releases/tag/${tagPrefix}${tag}`,
  };
}

export const kindLabel = (product: Product, locale: Locale) => ui[locale].kinds[product.type];

export type ProductFacts = {
  kind: string;
  platforms: string[];
  stack: string[];
  license?: string;
  version?: string;
};

/** The SPDX name as a figure: "GPL-3.0-or-later" reads "GPL-3.0+", "-only" is dropped. */
const licenseLabel = (spdx?: string) => spdx?.replace(/-or-later$/, "+").replace(/-only$/, "");

export const productFacts = (product: Product, locale: Locale): ProductFacts => ({
  kind: kindLabel(product, locale),
  platforms: platformLabels(product, locale),
  stack: product[locale].stack ?? [],
  license: licenseLabel(product.license),
  version: versionOf(product.slug),
});

/** The first-open guide's lines for an unnotarized build, in the site's one wording. */
export function firstOpenLines(product: Product, locale: Locale): { summary: string; lines: string[] } | undefined {
  const rule = product.firstOpen;
  if (!rule) return undefined;
  const copy = ui[locale].firstOpen;
  const lines: string[] = [];
  if (rule.macos) {
    let line = rule.macos === "once" ? copy.macosOnce : copy.macosEachRelease;
    if (rule.macosFrom) {
      const scope = copy.macosFrom.replace("{version}", rule.macosFrom);
      line = locale === "zh" ? line.replace(/^macOS：/, `${scope}：`) : line.replace(/^macOS:/, `On ${scope}:`);
    }
    lines.push(line);
  }
  if (rule.windows) lines.push(copy.windows);
  return { summary: copy.summary, lines };
}
