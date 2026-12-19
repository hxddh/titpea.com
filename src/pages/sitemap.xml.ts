import { allPages, newestUpdate, updatedOf } from "../lib/pages";
import { privacyRoutes } from "../lib/pages/privacy-routes";

// lastmod is the day a page's content last changed on its own, from the same
// dates the feed uses (updatedOf): a product page on its latest release or on
// the later day its highlights for that release were written; Home and
// Releases, which list every release, on the latest such day anywhere. Pages
// with no such date (About, the privacy pages, products without synced
// releases) carry none rather than a build date that moves daily.
const newest = newestUpdate();
const lastmodFor = (model: (typeof allPages)[number]) =>
  model.kind === "product"
    ? updatedOf(model.slug)
    : model.kind === "home" || model.kind === "releases"
      ? newest
      : undefined;

const escapeXml = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export function GET() {
  const urls = [
    ...allPages.map((model) => ({ ...model.seo, lastmod: lastmodFor(model) })),
    ...privacyRoutes.map((route) => ({ ...route, lastmod: undefined })),
  ]
    .map((seo) => {
      const alternates = [
        `<xhtml:link rel="alternate" hreflang="en" href="${escapeXml(seo.alternates.en)}"/>`,
        `<xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(seo.alternates.zh)}"/>`,
        `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(seo.alternates.xDefault)}"/>`,
      ].join("");
      const lastmod = seo.lastmod ? `<lastmod>${seo.lastmod}</lastmod>` : "";
      return `<url><loc>${escapeXml(seo.canonicalUrl)}</loc>${lastmod}${alternates}</url>`;
    })
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    },
  );
}
