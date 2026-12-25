const parts = (version) => version.replace(/^v/, "").split(".").map(Number.parseFloat);

/** Orders versions by number: positive when `a` is the higher one. */
export function compareVersions(a, b) {
  const [left, right] = [parts(a), parts(b)];
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    const difference = (left[index] || 0) - (right[index] || 0);
    if (difference !== 0) return difference;
  }
  return 0;
}

/** Newest day first; on one day the higher version first, whichever finished publishing last. */
export const newestFirst = (a, b) => b.published.localeCompare(a.published) || compareVersions(b.version, a.version);

/**
 * The release the site shows. GitHub marks as "Latest" the release that
 * finished publishing last, so a slow build of v49 can take the mark from v51:
 * a higher version among the recent releases wins. A release that was really
 * withdrawn (deleted, or made a prerelease) is not in the list.
 */
export const currentRelease = (latest, recent) =>
  recent.reduce((best, release) => (compareVersions(release.version, best.version) > 0 ? release : best), latest);

/**
 * A release history that contains the current release: one entry per tag,
 * newest first, at most `limit` long. An empty history stays empty.
 */
export function withLatest(history, latest, limit) {
  if (history.length === 0) return history;
  return [latest, ...history.filter((release) => release.version !== latest.version)].sort(newestFirst).slice(0, limit);
}
