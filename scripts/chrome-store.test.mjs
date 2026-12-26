import assert from "node:assert/strict";
import { test } from "node:test";
import { storeDate, storeVersion } from "./chrome-store.mjs";

test("the version comes from the update check, not the XML prolog or the protocol", () => {
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?><gupdate protocol="2.0"><app appid="abc" status="ok"><updatecheck codebase="https://x/abc_10_1_0_0.crx" fp="" size="1" status="ok" version="10.1.0"/></app></gupdate>';
  assert.equal(storeVersion(xml), "v10.1.0");
  assert.equal(storeVersion('<?xml version="1.0"?><updatecheck status="noupdate"/>'), undefined);
});

test("the date is the store page's Updated line", () => {
  assert.equal(storeDate('<div class="a">Updated</div><div>December 25, 2026</div>'), "2026-12-25");
  assert.equal(storeDate("<div>Updated</div><div>soon</div>"), undefined);
  assert.equal(storeDate(""), undefined);
});
