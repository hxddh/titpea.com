import assert from "node:assert/strict";
import test from "node:test";
import { compareVersions, currentRelease, withLatest } from "./release-history.mjs";

const old = [
  { version: "v2.0.0", published: "2026-10-01", title: "" },
  { version: "v1.0.0", published: "2026-09-01", title: "" },
];

test("a failed listing keeps the old history and gains the new latest release", () => {
  const latest = { version: "v3.0.0", published: "2026-10-20", title: "Three" };
  assert.deepEqual(withLatest(old, latest, 5), [latest, ...old]);
});

test("the latest release already listed is not duplicated", () => {
  const latest = { version: "v2.0.0", published: "2026-10-01", title: "Two" };
  assert.deepEqual(
    withLatest(old, latest, 5).map((release) => release.version),
    ["v2.0.0", "v1.0.0"],
  );
});

test("the history stays within the limit, oldest dropped", () => {
  const latest = { version: "v3.0.0", published: "2026-10-20", title: "" };
  assert.deepEqual(
    withLatest(old, latest, 2).map((release) => release.version),
    ["v3.0.0", "v2.0.0"],
  );
});

test("an empty history stays empty", () => {
  assert.deepEqual(withLatest([], { version: "v1.0.0", published: "2026-01-01", title: "" }, 5), []);
});

test("versions compare by number, not by text", () => {
  assert.ok(compareVersions("v10.0.0", "v9.9.9") > 0);
  assert.ok(compareVersions("v1.2", "v1.2.1") < 0);
  assert.equal(compareVersions("v2.0", "2.0.0"), 0);
});

const sameDay = ["v51.0.0", "v50.0.0", "v49.0.0"].map((version) => ({ version, published: "2026-12-25", title: "" }));

test("a slower build of an older version does not take the site back", () => {
  assert.equal(currentRelease(sameDay[2], sameDay).version, "v51.0.0");
});

test("a withdrawn release is not in the list, so the site follows", () => {
  assert.equal(currentRelease(sameDay[2], sameDay.slice(2)).version, "v49.0.0");
});

test("a new latest release is taken as it is", () => {
  const latest = { version: "v52.0.0", published: "2026-12-26", title: "" };
  assert.equal(currentRelease(latest, sameDay), latest);
});

test("releases of one day are listed from the highest version", () => {
  assert.deepEqual(
    withLatest([...sameDay].reverse(), sameDay[0], 5).map((release) => release.version),
    ["v51.0.0", "v50.0.0", "v49.0.0"],
  );
});
