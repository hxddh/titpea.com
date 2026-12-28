// node --test scripts/typeset.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { commandHtml, pieces, typesetHtml } from "../src/lib/typeset.ts";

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
  assert.ok(kept("窗口里现在能上传超过 100 MiB 的文件，以前会被拒绝。").includes("100 MiB"));
});

test("English copy gets no break marks", () => {
  assert.ok(pieces("Pages stay in their language until you hold a key.").every((piece) => !piece.wraps));
});

test("an English paragraph does not end on one short word, nor split a short aside", () => {
  const last = (text) => pieces(text).at(-1);
  assert.deepEqual(last("The rerun shows what the change costs there."), {
    text: "costs there.",
    keep: true,
    wraps: false,
  });
  assert.ok(pieces("It runs each remedy (A B A B) and keeps what helps.").some((piece) => piece.text === "(A B A B)"));
});

test("a number after a clause mark starts a phrase of its own", () => {
  const texts = pieces("240 句错的漏掉 20 句，248 句对的误标 12 句，都算进去。").map((piece) => piece.text);
  assert.ok(texts.every((text) => !text.includes("，248")));
});

test("a Latin name does not carry a whole phrase to the last line", () => {
  assert.equal(pieces("表可以在 Hugging Face 或 Iceberg REST catalog 中。").at(-1).text, "catalog 中。");
});

test("what follows a command's -- stays with it", () => {
  assert.ok(commandHtml("claude mcp add corecut -- corecut mcp").includes(">-- corecut mcp<"));
});

test("a hand-written page breaks between words, and its tags and code stay as they are", () => {
  const html = typesetHtml(
    "<p>\n  你编辑的内容还会保存在内存中（\n  <code>chrome.storage.session</code>）以便撤销，退出后即清除。\n</p>",
  );
  assert.ok(html.includes("（<code>chrome.storage.session</code>）"));
  assert.ok(html.includes("<wbr>"));
  assert.doesNotMatch(html, /撤<wbr>销|<wbr>[，。）]/);
});

test("a quoted menu path stays on one line", () => {
  const kept = pieces("可选的同步要先在“设置 → 数据”里允许联网，能把对局导入棋谱库。").filter((piece) => piece.keep);
  assert.ok(kept.some((piece) => piece.text === "“设置 → 数据”"));
});

test("what cannot be done is one word", () => {
  const texts = pieces("第 12–42 课重写过，读不了几句就能动手走子。").map((piece) => piece.text);
  assert.ok(texts.some((text) => text.includes("读不了")));
});

test("who does something stays with what they do", () => {
  const texts = pieces("八个编码 Agent 的菜单栏状态灯：谁做完了、谁出错了、谁在等你。").map((piece) => piece.text);
  assert.ok(texts.every((text) => !/谁$/.test(text)));
});

test("a place word stays with the Latin name before it", () => {
  const kept = pieces("PageWise 自带的速度测试，在 Linux 上多次运行取中位数。").filter((piece) => piece.keep);
  assert.ok(kept.some((piece) => piece.text.includes("Linux 上")));
  assert.ok(
    !pieces("用 Chrome 下载后打开，再把它放进文件夹里。").some(
      (piece) => piece.keep && piece.text.includes("Chrome 下"),
    ),
  );
});
