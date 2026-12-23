// node --test scripts/new-product.test.mjs
import fs from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import { MARKER, camelCase, insertIntoIndex, insertTokens, productSource, siteOrder } from "./new-product.mjs";

const index = `import type { Product } from "../schema";
import alpha from "./alpha";
import gamma from "./gamma";
import worldClock from "./world-clock";

export const products: Product[] = [
  alpha,
  gamma,
  worldClock,
];
`;
const lineOf = { alpha: "storage", gamma: "agents", "world-clock": "everyday" };
const order = siteOrder(
  index,
  (slug) => `export default defineProduct({\n  slug: "${slug}",\n  line: "${lineOf[slug]}",\n`,
);

const tokens = `:root {
  --paper: #ffffff;
}
[data-product="alpha"] {
  --scene: #111111;
  --on-scene: #ffffff;
}
[data-product="world-clock"] {
  --scene: #333333;
  --on-scene: #ffffff;
}

.on-scene {
  color: var(--on-scene);
}
`;

test("site order reads each product's line", () => {
  assert.deepEqual(order, [
    { slug: "alpha", line: "storage" },
    { slug: "gamma", line: "agents" },
    { slug: "world-clock", line: "everyday" },
  ]);
});

test("a new product goes after the last product of its line", () => {
  const next = insertIntoIndex(index, order, "beta-tool", "storage");
  assert.match(next, /import alpha from "\.\/alpha";\nimport betaTool from "\.\/beta-tool";\nimport gamma/);
  assert.match(next, /\n {2}alpha,\n {2}betaTool,\n {2}gamma,\n/);
});

test("a line with no products yet puts it last", () => {
  const next = insertIntoIndex(index, order, "zeta", "games");
  assert.match(next, /import worldClock from "\.\/world-clock";\nimport zeta from "\.\/zeta";/);
  assert.match(next, /\n {2}worldClock,\n {2}zeta,\n\];/);
});

test("an existing slug is refused", () => {
  assert.throws(() => insertIntoIndex(index, order, "gamma", "agents"), /already/);
});

test("tokens: the scene lands in alphabetical order", () => {
  const css = insertTokens(tokens, "beta");
  assert.match(
    css,
    /\}\n\[data-product="beta"\] \{\n {2}--scene: [^\n]*\n {2}--on-scene: [^\n]*\n\}\n\[data-product="world-clock"\]/,
  );
  assert.equal(css.split(MARKER).length - 1, 2);
  assert.throws(() => insertTokens(css, "beta"), /already/);
});

test("tokens: a slug that sorts last follows the last scene", () => {
  const css = insertTokens(tokens, "zulu");
  assert.match(css, /#ffffff;\n\}\n\[data-product="zulu"\] \{\n[\s\S]*?\n\}\n\n\.on-scene \{/);
});

test("the product template marks every field to write, in both locales", () => {
  const source = productSource({ slug: "beta-tool", type: "extension", line: "everyday" });
  assert.match(source, /slug: "beta-tool"/);
  assert.match(source, /category: "BrowserApplication"/);
  assert.match(source, /^ {2}en: \{/m);
  assert.match(source, /^ {2}zh: \{/m);
  assert.equal(source.match(/kind: "cards"/g)?.length, 2);
  assert.equal(source.match(/kind: "faq"/g)?.length, 2);
  assert.ok(source.split(MARKER).length - 1 >= 20);
  assert.equal(camelCase("beta-tool"), "betaTool");
});

test("tokens: the real tokens.css, whose rules sit indented inside @layer", () => {
  const real = fs.readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
  const css = insertTokens(real, "zz-sample");
  assert.match(css, /\n {2}\[data-product="zz-sample"\] \{\n {4}--scene: #/);
});
