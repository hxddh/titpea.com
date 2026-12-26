// Refresh src/content/releases.json from each repository's latest GitHub
// release, a package's latest PyPI version or an extension's version in the
// Chrome Web Store (tag and publish date), so download buttons, meta lines, catalog
// cards, and About carry the current tag and date without hand edits. Each
// entry also keeps `history`: its last five published releases (tag, date,
// title), newest first, for the releases page. CI runs this before every build and on a daily
// schedule. If GitHub cannot be reached, the committed tags stay and the
// build continues; `--strict` turns that into a failure.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import * as prettier from "prettier";
import { highlightsFrom, summaryFrom } from "./release-notes.mjs";
import { compareVersions, currentRelease, newestFirst, withLatest } from "./release-history.mjs";
import { storeDate, storeVersion } from "./chrome-store.mjs";

const file = new URL("../src/content/releases.json", import.meta.url);
const releases = JSON.parse(fs.readFileSync(file, "utf8"));
const strict = process.argv.includes("--strict");
const token = process.env.GITHUB_TOKEN;
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "titpea-release-sync",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const changes = [];
/** Lines parsed from each latest release's notes, for the CI summary only. */
const quoted = {};
const problems = [];
const historyLength = 5;

/**
 * A repository that ships more than one product names its tags with a prefix
 * (`tagPrefix: "lenslet-"` for lenslet-v4.0.0): the site keeps the bare version,
 * and only tags with that prefix count.
 */
const bare = (tag, prefix = "") => (prefix && tag?.startsWith(prefix) ? tag.slice(prefix.length) : tag);
const isVersion = (tag, prefix = "") =>
  (!prefix || tag?.startsWith(prefix)) && /^v?\d+\.\d+/.test(bare(tag, prefix) ?? "");

/** A GitHub release as the site stores it, plus the release itself (`source`), which is not stored. */
const entryOf = (release, prefix = "") => ({
  version: bare(release.tag_name, prefix),
  published: release.published_at.slice(0, 10),
  title: (release.name ?? "").trim(),
  source: release,
});
const stored = ({ version, published, title }) => ({ version, published, title });

/** The repository's last published releases, newest first, each with its `source` from GitHub; drafts and prereleases left out. */
async function historyOf(repo, prefix = "") {
  // A shared repository's other products can fill a page, so read on (as far
  // as latestRelease does) until this product's own releases fill the history.
  const releases = [];
  for (let page = 1; page <= 3; page += 1) {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, {
      headers,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status} listing releases`);
    const batch = await response.json();
    releases.push(...batch);
    const own = releases.filter((release) => isVersion(release.tag_name, prefix)).length;
    if (batch.length < 100 || own >= historyLength) break;
  }
  return releases
    .filter((release) => !release.draft && !release.prerelease && isVersion(release.tag_name, prefix))
    .filter((release) => /^\d{4}-\d{2}-\d{2}/.test(release.published_at ?? ""))
    .map((release) => entryOf(release, prefix))
    .sort(newestFirst)
    .slice(0, historyLength);
}

/**
 * The latest release of one product. A repository's own "latest" can belong to
 * another product it ships (a different tag prefix), so a prefixed product
 * takes the newest published, non-prerelease release with its own prefix.
 */
async function latestRelease(repo, prefix = "") {
  if (!prefix) {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }
  for (let page = 1; page <= 3; page += 1) {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, {
      headers,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status} listing releases`);
    const releases = await response.json();
    const own = releases
      .filter((release) => !release.draft && !release.prerelease && isVersion(release.tag_name, prefix))
      .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));
    if (own.length > 0) return own[0];
    if (releases.length < 100) break;
  }
  throw new Error(`no release tagged ${prefix}…`);
}

/**
 * A package published to PyPI rather than as GitHub releases (`pypi:
 * "storageops"`): its latest non-yanked version and upload date, and the last
 * five as history. PyPI versions carry no `v`; the site writes tags with one.
 */
async function syncPypi(slug, entry) {
  const response = await fetch(`https://pypi.org/pypi/${entry.pypi}/json`, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { info, releases: files } = await response.json();
  const uploads = Object.entries(files)
    .filter(([, uploads]) => uploads.length > 0 && !uploads.every((upload) => upload.yanked))
    .filter(([version]) => /^\d+\.\d+(\.\d+)?$/.test(version))
    .map(([version, uploads]) => ({
      version: `v${version}`,
      uploaded: uploads.map((upload) => upload.upload_time_iso_8601 ?? upload.upload_time).sort()[0],
    }))
    .sort((a, b) => b.uploaded.localeCompare(a.uploaded))
    .map(({ version, uploaded }) => ({ version, published: uploaded.slice(0, 10), title: version }));
  // The latest is PyPI's own current version (the highest non-pre-release),
  // not the newest upload: a maintenance 1.9.1 after 2.0.0 is not current,
  // even when later maintenance uploads push 2.0.0 out of the recent history.
  const latest = uploads.find((release) => release.version === `v${info?.version}`) ?? uploads[0];
  if (!latest) throw new Error("no published version");
  // The current version leads the history, so a date sort cannot drop it.
  const history = [latest, ...uploads.filter((release) => release !== latest)].slice(0, historyLength);
  if (
    latest.version !== entry.version ||
    latest.published !== entry.published ||
    JSON.stringify(history) !== JSON.stringify(entry.history ?? [])
  ) {
    changes.push(`${slug}: ${entry.version} → ${latest.version} (${latest.published}, PyPI)`);
    entry.version = latest.version;
    entry.published = latest.published;
    entry.history = history;
  }
}

/**
 * An extension in the Chrome Web Store (`chrome: "<extension id>"`): the version
 * Chrome itself is told to install, and the store page's "Updated" date, or the
 * day the version was first seen when the page cannot be read. The store keeps
 * no older versions, so the history is what earlier syncs recorded.
 */
async function syncChrome(slug, entry) {
  const query = new URLSearchParams({
    response: "updatecheck",
    acceptformat: "crx3",
    prodversion: "140.0",
    x: `id=${entry.chrome}&uc`,
  });
  const response = await fetch(`https://clients2.google.com/service/update2/crx?${query}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const version = storeVersion(await response.text());
  if (!version) throw new Error("no published version");
  if (version === entry.version) return;
  const page = await fetch(`https://chromewebstore.google.com/detail/${entry.chrome}?hl=en`).catch(() => undefined);
  const published = storeDate(page?.ok ? await page.text() : "") ?? new Date().toISOString().slice(0, 10);
  changes.push(`${slug}: ${entry.version} → ${version} (${published}, Chrome Web Store)`);
  entry.version = version;
  entry.published = published;
  entry.history = [{ version, published, title: version }, ...(entry.history ?? [])].slice(0, historyLength);
}

for (const [slug, entry] of Object.entries(releases)) {
  if (entry.chrome) {
    await syncChrome(slug, entry).catch((error) => problems.push(`${slug} (Chrome Web Store): ${error.message}`));
    continue;
  }
  if (entry.pypi) {
    await syncPypi(slug, entry).catch((error) => problems.push(`${slug} (PyPI ${entry.pypi}): ${error.message}`));
    continue;
  }
  try {
    const release = await latestRelease(entry.repo, entry.tagPrefix);
    if (!isVersion(release.tag_name, entry.tagPrefix))
      throw new Error(`unexpected tag ${JSON.stringify(release.tag_name)}`);
    if (!/^\d{4}-\d{2}-\d{2}/.test(release.published_at ?? "")) throw new Error(`${release.tag_name} has no date`);
    const marked = entryOf(release, entry.tagPrefix);
    // A failed listing keeps the committed history; the latest tag still updates,
    // so it is merged in: the history always contains the current release.
    const listed = await historyOf(entry.repo, entry.tagPrefix).catch((error) => {
      problems.push(`${slug} (${entry.repo}): ${error.message}`);
      return entry.history ?? [];
    });
    const current = currentRelease(marked, listed);
    const { version: tag, published } = current;
    const url =
      current.source?.html_url ?? `https://github.com/${entry.repo}/releases/tag/${entry.tagPrefix ?? ""}${tag}`;
    // The site links the notes and never quotes them (releaseHighlights are
    // written by hand); the parsed lines go only to the CI summary below,
    // where the owner reads them when writing highlights.
    const body = current.source?.body ?? "";
    quoted[slug] = { summary: summaryFrom(current.title, body, tag), items: highlightsFrom(body) };
    const nextNotes = { url };
    // `/releases/latest` opens the release GitHub marks: while that is an older
    // one, the site links the current release itself (shared.ts, productCopy).
    const markedLatest = compareVersions(tag, marked.version) > 0 ? marked.version : undefined;
    if (markedLatest) {
      console.log(
        `::warning title=GitHub marks an older release as Latest::${entry.repo} marks ${markedLatest}, but ${tag} is published. The site shows and links ${tag}; set it as the latest release on GitHub.`,
      );
    }
    if (markedLatest !== entry.markedLatest) {
      changes.push(
        `${slug}: GitHub's Latest mark is ${markedLatest ? `on ${markedLatest}, not ${tag}` : "right again"}`,
      );
      if (markedLatest) entry.markedLatest = markedLatest;
      else delete entry.markedLatest;
    }
    const history = withLatest(listed, current, historyLength).map(stored);
    if (JSON.stringify(history) !== JSON.stringify(entry.history ?? [])) {
      if (history.length > 0) entry.history = history;
      else delete entry.history;
      changes.push(`${slug}: history ${history.map((release) => release.version).join(", ") || "(none)"}`);
    }
    if (
      tag !== entry.version ||
      published !== entry.published ||
      JSON.stringify(nextNotes) !== JSON.stringify(entry.notes)
    ) {
      changes.push(`${slug}: ${entry.version} → ${tag} (${published})`);
      entry.version = tag;
      entry.published = published;
      delete entry.releaseCount;
      entry.notes = nextNotes;
    }
  } catch (error) {
    problems.push(`${slug} (${entry.repo}): ${error.message}`);
  }
}

// In CI, list what the site will quote from each release, so the owner can
// read it on the run page before or after it ships.
if (process.env.GITHUB_STEP_SUMMARY) {
  const cell = (text = "") => String(text).replaceAll("|", "\\|").replaceAll("\n", " ");
  const rows = Object.entries(releases).map(
    ([slug, entry]) =>
      `| ${slug} | ${cell(entry.version)} | ${cell(entry.published)} | ${cell(quoted[slug]?.summary)} | ${cell((quoted[slug]?.items ?? []).join(" · "))} |`,
  );
  fs.appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    [
      "### Latest release notes (for writing releaseHighlights; the site only links them)",
      "",
      "| Product | Tag | Date | Summary | Highlights |",
      "| --- | --- | --- | --- | --- |",
      ...rows,
      "",
    ].join("\n"),
  );
}

// Written through Prettier so a synced file passes format:check as committed.
if (changes.length > 0) {
  const path = fileURLToPath(file);
  const options = (await prettier.resolveConfig(path)) ?? {};
  fs.writeFileSync(file, await prettier.format(JSON.stringify(releases), { ...options, filepath: path }));
}

console.log(changes.length > 0 ? `Release tags updated:\n- ${changes.join("\n- ")}` : "Release tags are current.");
if (problems.length > 0) {
  console[strict ? "error" : "warn"](`Could not read the latest release for:\n- ${problems.join("\n- ")}`);
  if (strict) process.exit(1);
}
