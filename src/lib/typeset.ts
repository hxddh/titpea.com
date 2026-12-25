/**
 * How a line may break, decided when the page is built. Browsers break a line
 * after any hyphen and between any two Chinese characters, so "built-in" splits
 * and a Chinese paragraph ends on half a word (「章／节」). These functions only
 * mark what stays together; the words are unchanged.
 */

export interface Piece {
  text: string;
  /** Stays on one line. */
  keep: boolean;
}

const han = /\p{Script=Han}/u;
/** The shortest last line a Chinese paragraph may end on, in characters. */
const TAIL = 4;
/** A hyphenated word (or a Chinese date) longer than this may break after its hyphen. */
const LONG_WORD = 18;
const hyphenated = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+|\d+ 年 \d+ 月(?: \d+ 日)?/gu;
const segmenter = new Intl.Segmenter("zh", { granularity: "word" });

/** Where the last words of a Chinese paragraph start: whole words, at least TAIL characters. */
function tailStart(text: string): number {
  if (!han.test(text.slice(-TAIL))) return text.length;
  let start = text.length;
  let count = 0;
  for (const { segment, index, isWordLike } of [...segmenter.segment(text)].reverse()) {
    if (count >= TAIL) break;
    // A space or a clause mark is a good place for the line to end already.
    if (count > 1 && /[\s，。；：、！？]/.test(segment)) break;
    start = index;
    if (isWordLike) count += segment.length;
  }
  return start;
}

/** Copy as pieces: hyphenated words, and the end of a Chinese paragraph when `end` is set, stay together. */
export function pieces(text: string, end = true): Piece[] {
  const cut = end ? tailStart(text) : text.length;
  const out: Piece[] = [];
  const push = (part: string, keep: boolean) => {
    if (part) out.push({ text: part, keep });
  };
  const body = text.slice(0, cut);
  let at = 0;
  for (const match of body.matchAll(hyphenated)) {
    if (match[0].length > LONG_WORD) continue;
    push(body.slice(at, match.index), false);
    push(match[0], true);
    at = match.index + match[0].length;
  }
  push(body.slice(at), false);
  push(text.slice(cut), true);
  return out;
}

/**
 * A Chinese title breaks at its spaces and punctuation (`keep-all`). A Latin
 * name and the one to three characters beside it are one phrase (「和 KataGo
 * 下」「OpenDAL 的修复」), so the spaces inside it do not break.
 */
const latin = "[A-Za-z0-9][\\w.+-]*(?: [A-Za-z0-9][\\w.+-]*)*";
const before = "(?<=^|[\\s，。；：、！？])\\p{Script=Han}{1,2} ";
const after = " \\p{Script=Han}{1,3}(?=$|[，。；：、！？])";
const phrase = new RegExp(`${before}${latin}(?:${after})?|${latin}${after}`, "gu");

export function titlePieces(text: string): Piece[] {
  const out: Piece[] = [];
  let at = 0;
  for (const match of text.matchAll(phrase)) {
    if (match.index > at) out.push({ text: text.slice(at, match.index), keep: false });
    out.push({ text: match[0], keep: true });
    at = match.index + match[0].length;
  }
  if (at < text.length) out.push({ text: text.slice(at), keep: false });
  return out;
}

/**
 * A command as the pieces it may wrap between: its words, an option with its
 * value, a pipe with what it feeds. Only a long word (a URL) wraps inside, at
 * its slashes. Joined with spaces, the pieces are the command.
 */
function commandPieces(command: string): string[] {
  const out: string[] = [];
  for (const word of command.split(" ")) {
    const last = out.at(-1);
    const joins =
      last !== undefined &&
      last.length + word.length < 26 &&
      (last === "|" || last === "--" || (/^--?[\w-]+$/.test(last) && !word.startsWith("-")));
    if (joins) out[out.length - 1] = `${last} ${word}`;
    else out.push(word);
  }
  return out;
}

/** A piece this short never wraps; a longer one wraps at its slashes. */
const SHORT_PIECE = 30;
const escaped = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The command as HTML. A string, because the line is `pre-wrap`: a template's own spaces would show. */
export function commandHtml(command: string): string {
  const keep = (text: string) => `<span class="keep">${escaped(text)}</span>`;
  const out: string[] = [];
  const pieces = commandPieces(command);
  for (let index = 0; index < pieces.length; index += 1) {
    const piece = pieces[index];
    if (piece.length <= SHORT_PIECE) {
      out.push(keep(piece));
      continue;
    }
    const parts = piece.split(/(?<=[^/]\/)(?=[^/])/);
    // What a URL is piped into stays with the file's name: never a line of `| sh`.
    const tail = parts.length > 1 && pieces[index + 1]?.startsWith("| ") ? `${parts.pop()} ${pieces[++index]}` : "";
    out.push(parts.map(escaped).join("<wbr>") + (tail && `<wbr>${keep(tail)}`));
  }
  return out.join(" ");
}
