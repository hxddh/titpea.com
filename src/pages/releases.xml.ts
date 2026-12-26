// Atom feed of the latest release per product, built from releases.json,
// so readers can follow every product in one subscription.
import { site } from "../content/site";
import { feedEntries } from "../lib/pages";

const escapeXml = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Copy as HTML for the entry's content: escaped, with `code` as on the site. */
const prose = (value: string) => escapeXml(value).replace(/`([^`]+)`/g, "<code>$1</code>");

/** Copy as plain text for <summary>: the backticks dropped. */
const plain = (value: string) => escapeXml(value.replace(/`([^`]+)`/g, "$1"));

export function GET() {
  const entries = feedEntries();
  // The feed changes when any entry does, release or highlights.
  const updated =
    entries
      .map((entry) => entry.updated)
      .sort()
      .at(-1) ?? "2026-01-01";
  const body = entries
    .map((entry) => {
      const content = [
        `<p>${prose(entry.releaseSummary ?? entry.summary)}</p>`,
        entry.items.length > 0 ? `<ul>${entry.items.map((item) => `<li>${prose(item)}</li>`).join("")}</ul>` : "",
        `<p><a href="${escapeXml(entry.notesUrl)}">${escapeXml(entry.notesLabel)}</a></p>`,
      ].join("");
      return `  <entry>
    <id>tag:titpea.com,${entry.published}:${entry.slug}/${escapeXml(entry.version)}</id>
    <title>${escapeXml(`${entry.name} ${entry.version}`)}</title>
    <published>${entry.published}T00:00:00Z</published>
    <updated>${entry.updated}T00:00:00Z</updated>
    <link rel="alternate" href="${escapeXml(entry.pageUrl)}"/>
    <link rel="related" href="${escapeXml(entry.notesUrl)}"/>
    <summary>${plain(entry.releaseSummary ?? entry.summary)}</summary>
    <content type="html">${escapeXml(content)}</content>
  </entry>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${site.baseUrl}/releases.xml</id>
  <title>Titpea releases</title>
  <subtitle>The latest release of every Titpea product.</subtitle>
  <updated>${updated}T00:00:00Z</updated>
  <author><name>hxddh</name><uri>${site.github}</uri></author>
  <link rel="self" href="${site.baseUrl}/releases.xml"/>
  <link rel="alternate" href="${site.baseUrl}/releases/"/>
${body}
</feed>
`;
  return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}
