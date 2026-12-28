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
  /** A Chinese line may break before it. */
  wraps?: boolean;
}

const han = /\p{Script=Han}/u;
/** The shortest last line a Chinese paragraph may end on, in characters. */
const TAIL = 4;
/** A hyphenated word (or a name with its number, a short aside in brackets, a Chinese date, a size with its unit, a quoted menu path) longer than this may break after its hyphen. */
const LONG_WORD = 18;
const hyphenated =
  /“[^“”→]+(?: → [^“”→]+)+”|Claude Code|[(（][^()（）]{1,12}[)）]|\p{Script=Latin}+ \d[\d.]*\+?(?![\p{L}\d-])|[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+|\d+ 年 \d+ 月(?: \d+ 日)?|\d[\d.,]* (?:[KMGT]i?B|Gbps|ms|s)(?![\p{L}\d])/gu;
/** The same in English copy, where a range (「33–109×」) stays whole too; in Chinese its measure word holds it. */
const hyphenatedLatin = new RegExp(`\\d[\\d.,]*–\\d[\\d.]*[×%]?|${hyphenated.source}`, "gu");
const segmenter = new Intl.Segmenter("zh", { granularity: "word" });

/** Single characters the segmenter leaves alone that lean on the word before them, or on the one after. */
const LEANS_BACK = new Set("的了着过们吗呢吧地得里上下中后前时内外间处栏器性度化者页版次个种条");
const LEANS_ON = new Set(
  "不没把被在从向和与或对给按为由每第各再就都也才最更很这那你我它是会要让用无未可单多全新旧已并只仅先另若及想请仍还且则跨非自谁",
);
const OPENS = /[（《「『“‘]$/u;
const CLOSES = /^[，。；：、！？）》」』”’…·—]/u;
/** Words this copy uses that the segmenter does not know and would cut in two. */
const KNOWN =
  /(\p{Script=Han}不[了到]|文件夹|命令行|二进制|提示词|退出码|错误码|任务栏|重写|没用|第三方|时间线|烂番茄|不可用|百万级|存储桶|全局题|工作区|示意图|实验室|元数据|状态灯|自由式|棋谱库|做完|点一下|按住一个键|一个键|桌面端|工作流|标题|前缀|下方|桌面版|终端版|扩展包|技能包|证书链|凭证链|快捷键|方向键|数据库|数据流|违约金|搜索框|商店|服务商|服务端|客户端|空位|悬停|复盘|标签页|内置|内容|取决于|抢占|录制|响应流|森林图|子进程|逐字节|字节数|列存表|预编译|高对比|小时制|自定义|自适应|登录项|写入|加载|缓存|账号|乱序|失着|公式块|实例锁|扫描件|扫描页|大文档|穹顶|火星日|面包香|本机|离线|对弈)/u;
const segments = (text: string) =>
  text.split(KNOWN).flatMap((part, i) => (i % 2 ? [part] : [...segmenter.segment(part)].map(({ segment }) => segment)));
/** A number waiting for its measure word, and one that has it. */
const amount = /(?<![\p{L}\d.,-])[\d.,–−]+ ?$/u;
const counted = /(?<![\p{L}\d.,-])[\d.,–−]+ \p{Script=Han}/u;
/** A place word or 的 after a Latin name (「在 Linux 上」), which the space between them would let go. */
const PLACED = /^[上里中下内的]$/;
const placed = /[\p{Script=Latin}\d] [上里中下内的]/u;
const hanEnd = (text: string) => text.match(/\p{Script=Han}*$/u)?.[0].length ?? 0;
/** A run of glued words longer than this may break between two of them. */
const LONG_RUN = 6;

/**
 * Chinese copy as the words a line may break between. The segmenter leaves an
 * unknown word in single characters (「复」「盘」), so two single characters, or
 * one and the word it leans on, stay together; so do a number and its measure
 * word (「3 个」).
 */
function words(text: string): string[] {
  const out: string[] = [];
  let last = "";
  for (const segment of segments(text)) {
    const run = out.at(-1) ?? "";
    const spaced = /\s$/.test(run);
    const measured = amount.test(run) && han.test(segment);
    // A clause mark ends its phrase: the number after it (「20 句，248 句」) starts another.
    const latin =
      !han.test(segment) && !han.test(last) && !(CLOSES.test(last) && /\p{Script=Han}[^\p{L}\p{N}]*$/u.test(run));
    const single = segment.length === 1 && han.test(segment);
    const leans = (single && (LEANS_BACK.has(segment) || (last.length === 1 && han.test(last)))) || LEANS_ON.has(last);
    const joins =
      out.length > 0 &&
      (/^\s/.test(segment) ||
        CLOSES.test(segment) ||
        OPENS.test(run) ||
        measured ||
        latin ||
        (PLACED.test(segment) && /[\p{Script=Latin}\d] $/u.test(run)) ||
        (!spaced && !CLOSES.test(last) && leans && hanEnd(run) + segment.length <= LONG_RUN));
    if (joins) out[out.length - 1] = run + segment;
    else if (LEANS_ON.has(last) && run.length > 1 && !spaced) {
      // The run is full: the word that leans on this one moves to it.
      out[out.length - 1] = run.slice(0, -1);
      out.push(last + segment);
    } else out.push(segment);
    last = segment;
  }
  return out;
}

/** The last two words of an English paragraph, when the last is too short to stand on a line alone. */
const lastTwo = /[^\s]+ [^\s]{1,10}$/;

/** Where the last words of a Chinese paragraph start: whole words, at least TAIL characters. */
function tailStart(text: string): number {
  if (!han.test(text)) {
    const last = text.split(" ").length > 4 ? text.match(lastTwo) : null;
    return last?.index !== undefined && last[0].length <= LONG_WORD ? last.index : text.length;
  }
  if (!han.test(text.slice(-TAIL))) return text.length;
  let start = text.length;
  let count = 0;
  for (const word of words(text).reverse()) {
    if (count >= TAIL) break;
    // A space or a clause mark is a good place for the line to end already.
    if (count > 1 && /[\s，。；：、！？]$/.test(word)) break;
    start -= word.length;
    count += word.replace(/[^\p{L}\p{N}]/gu, "").length;
  }
  // A Latin name in the last word would carry a whole phrase to the last line; keep only its end.
  if (text.length - start > LONG_WORD) {
    const space = text.slice(0, -TAIL).lastIndexOf(" ") + 1;
    return space > start ? space : start;
  }
  return start;
}

/**
 * Copy as pieces: hyphenated words, and the end of a Chinese paragraph when
 * `end` is set, stay together; the rest of a Chinese paragraph is its words,
 * each of which may start a line (`wraps`).
 */
export function pieces(text: string, end = true): Piece[] {
  const chinese = han.test(text);
  const cut = end ? tailStart(text) : text.length;
  const out: Piece[] = [];
  const push = (part: string, keep: boolean) => {
    if (!part) return;
    const before = out.at(-1)?.text ?? "";
    const wraps =
      chinese && before !== "" && !/\s$/.test(before) && !OPENS.test(before) && !/^\s/.test(part) && !CLOSES.test(part);
    out.push({ text: part, keep, wraps });
  };
  const prose = (part: string) => {
    if (!han.test(part)) return push(part, false);
    for (const word of words(part)) push(word, word.length <= LONG_WORD && (counted.test(word) || placed.test(word)));
  };
  const body = text.slice(0, cut);
  let at = 0;
  for (const match of body.matchAll(chinese ? hyphenated : hyphenatedLatin)) {
    if (match[0].length > LONG_WORD) continue;
    prose(body.slice(at, match.index));
    push(match[0], true);
    at = match.index + match[0].length;
  }
  prose(body.slice(at));
  push(text.slice(cut), true);
  return out;
}

/** Text of one element; a comment, a tag, or a whole code span or address is passed over. */
const markup = /(<!--email_off-->[\s\S]*?<!--\/email_off-->|<!--[\s\S]*?-->|<code[\s\S]*?<\/code>|<[^>]+>)/;

/**
 * A hand-written Chinese page (a privacy policy) as HTML, with the same breaks
 * as product copy. A line end the source has beside a bracket is not a space.
 */
export function typesetHtml(html: string): string {
  const parts = html.split(markup);
  return parts
    .map((part, i) => {
      if (i % 2 || !han.test(part)) return part;
      const text = part
        .replace(/\s+/g, " ")
        .replace(/(?<=[（《「『“‘]) $/u, "")
        .replace(/^ (?=[，。；：、！？）》」』”’])/u, "");
      const ends = /^<\/(?:p|li)>/.test(parts[i + 1] ?? "");
      const lead = ends ? text.trimEnd() : text;
      return pieces(lead, ends)
        .map(
          (piece) =>
            (piece.wraps ? "<wbr>" : "") + (piece.keep ? `<span class="keep">${piece.text}</span>` : piece.text),
        )
        .join("");
    })
    .join("");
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
      (last === "|" || last === "--" || last.startsWith("-- ") || (/^--?[\w-]+$/.test(last) && !word.startsWith("-")));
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
    // Browsers break a line after a hyphen too; a part that fits stays whole.
    out.push(
      parts.map((part) => (part.length <= SHORT_PIECE ? keep(part) : escaped(part))).join("<wbr>") +
        (tail && `<wbr>${keep(tail)}`),
    );
  }
  return out.join(" ");
}
