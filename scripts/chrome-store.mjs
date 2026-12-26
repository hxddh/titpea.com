// What the Chrome Web Store says about an extension, read from its two answers.

/** The version in the update check's XML, as the tag the site writes (`v10.1.0`), or none. */
export function storeVersion(xml) {
  const version = xml.match(/<updatecheck\b[^>]*\sversion="(\d+(?:\.\d+)+)"/)?.[1];
  return version && `v${version}`;
}

/** The "Updated" date on the extension's English store page (`2026-12-25`), or none. */
export function storeDate(html) {
  const date = html.match(/>Updated<\/div>\s*<div[^>]*>([A-Z][a-z]+ \d{1,2}, \d{4})</)?.[1];
  const day = date && new Date(`${date} UTC`);
  return day && !Number.isNaN(day.getTime()) ? day.toISOString().slice(0, 10) : undefined;
}
