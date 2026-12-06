// The hand-written product privacy pages (src/pages/**/privacy/index.astro)
// are not product models, so siteRoutes does not list them. Chrome Web Store
// listings link to them, so sitemap.xml, QA and the production smoke test
// discover them here from their frontmatter rather than listing them twice.
import fs from "node:fs";
import path from "node:path";
import { absoluteUrl } from "../../content/site";
import type { Locale } from "../../content/schema";

const pagesDir = path.resolve(process.cwd(), "src/pages");

function privacyFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) return [];
    const page = path.join(full, "index.astro");
    // A product's policy lives at <product>/privacy/. The site-wide /privacy/
    // and /zh/privacy/ index pages are ordinary site routes, listed by siteRoutes.
    const isProductPolicy = entry.name === "privacy" && dir !== pagesDir && dir !== path.join(pagesDir, "zh");
    return [...(isProductPolicy && fs.existsSync(page) ? [page] : []), ...privacyFiles(full)];
  });
}

function literal(source: string, file: string, pattern: RegExp, name: string): string {
  const match = pattern.exec(source);
  if (!match) throw new Error(`${path.relative(process.cwd(), file)}: cannot read ${name} for privacy routes`);
  return match[1].trim();
}

export type PrivacyPolicyRoute = {
  path: string;
  locale: Locale;
  current: string;
  kind: "privacy";
  slug: string;
  title: string;
  canonicalPath: string;
  canonicalUrl: string;
  alternatePath: string;
  alternates: { en: string; zh: string; xDefault: string };
  ogImage: string;
  expectedText: string[];
};

/** Hand-written product privacy policy routes, derived from src/pages/<slug>/privacy/index.astro. */
export const privacyRoutes: PrivacyPolicyRoute[] = privacyFiles(pagesDir)
  .map((file) => {
    const source = fs.readFileSync(file, "utf8");
    const routePath = literal(source, file, /const path = "([^"]+)"/, "path");
    const alternatePath = literal(source, file, /const alternatePath = "([^"]+)"/, "alternatePath");
    const locale = literal(source, file, /\blocale: "(en|zh)"/, "locale") as Locale;
    const current = literal(source, file, /\bcurrent="([^"]+)"/, "current");
    const enPath = locale === "en" ? routePath : alternatePath;
    const zhPath = locale === "zh" ? routePath : alternatePath;
    return {
      path: routePath,
      locale,
      current,
      kind: "privacy" as const,
      slug: current,
      title: literal(source, file, /\btitle: "([^"]+)"/, "title"),
      canonicalPath: routePath,
      canonicalUrl: absoluteUrl(routePath),
      alternatePath,
      alternates: {
        en: absoluteUrl(enPath),
        zh: absoluteUrl(zhPath),
        xDefault: absoluteUrl(enPath),
      },
      ogImage: literal(source, file, /\bogImage: "([^"]+)"/, "ogImage"),
      expectedText: [literal(source, file, /<h1>([^<{]+)<\/h1>/, "h1")],
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));
