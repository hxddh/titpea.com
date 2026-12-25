// node --test scripts/typeset.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { pieces } from "../src/lib/typeset.ts";

/** The copy with `|` where a Chinese line may break between two characters. */
const marked = (text) =>
  pieces(text)
    .map((piece) => (piece.wraps ? "|" : "") + piece.text)
    .join("");

test("the words are unchanged", () => {
  for (const text of ["剖析 OpenDAL operator，并证明每一处修复。", "Read-only, for Chrome 138 and later."]) {
    assert.equal(
      pieces(text)
        .map((piece) => piece.text)
        .join(""),
      text,
    );
  }
});

test("Chinese copy breaks between words, never before a closing mark", () => {
  assert.equal(marked("剖析 OpenDAL operator，并证明每一处修复。"), "剖析 OpenDAL operator，|并证明|每一处修复。");
  assert.match(marked("自动存进文件夹或上次选的文件夹；已收藏时再点直接编辑，不重复添加。"), /文件夹；\|/);
  assert.doesNotMatch(marked("点“看改动”打开只读窗口，逐行看每个文件的改动。"), /\|[”，。]|“\|/);
});

test("a number stays with its measure word, a name with its number", () => {
  const kept = (text) => pieces(text).flatMap((piece) => (piece.keep ? [piece.text] : []));
  assert.ok(kept("选好以后，在 356,164 个对象里挑出要看的那几个。").includes("在 356,164 个"));
  assert.ok(kept("See Section 5 of the file.").includes("Section 5"));
});

test("English copy gets no break marks", () => {
  assert.ok(pieces("Pages stay in their language until you hold a key.").every((piece) => !piece.wraps));
});
