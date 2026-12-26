/**
 * Shared by capture-board-screenshots.mjs and record-board-demos.mjs: where the
 * Goban and Chessboard checkouts live, the release each capture is pinned to,
 * and the games both scripts load. A checkout at any other commit is refused,
 * so a capture always shows a released UI, never unreleased work on main.
 *
 *   git clone https://github.com/hxddh/goban /tmp/board-apps/goban
 *   git clone https://github.com/hxddh/chessboard /tmp/board-apps/chessboard
 *   git -C /tmp/board-apps/goban checkout v14.0.0
 *   git -C /tmp/board-apps/chessboard checkout v37.0.0
 *   (chessboard) npm ci && node scripts/gen-engine-src.mjs && node scripts/gen-maia-src.mjs && node scripts/bundle.mjs
 *   (gen-maia-src writes the Maia nets the app ships since 13.0, as its own scripts/sync-dist.mjs does)
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";

export const appsRoot = process.env.BOARD_APPS ?? "/tmp/board-apps";

/** Bump these, re-check out, and re-run both scripts when a new release ships. */
export const pinned = { goban: "v14.0.0", chessboard: "v37.0.0" };

export function assertPinned(app) {
  const dir = path.join(appsRoot, app);
  let tag = "";
  try {
    tag = execFileSync("git", ["-C", dir, "describe", "--tags", "--exact-match"], {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    // Not on a tag.
  }
  if (tag !== pinned[app]) {
    throw new Error(`${dir} must be checked out at ${pinned[app]} (found ${tag || "an untagged commit"})`);
  }
  return path.join(dir, "src/web");
}

// The app's own engine playing both sides, Black at Hard and White at Even:
// Black completes five down the e file on move 29.
export const GOMOKU_SGF = `(;GM[1]FF[4]SZ[15]AP[Goban:capture]
;B[hh];W[ig];B[hf];W[hg];B[gg];W[ii];B[gf];W[if];B[ie];W[fh]
;B[he];W[je];B[gh];W[ge];B[fg];W[id];B[ef];W[ij];B[ih];W[de]
;B[ff];W[df];B[ee];W[dd];B[eh];W[di];B[eg];W[ed];B[ei]
)`;

// The engine again, Black at Beginner and White at Normal: Black gives up the
// initiative at move 17 and leaves an open three unblocked at move 27, so the
// review has something to name.
export const GOMOKU_REVIEW_SGF = `(;GM[1]FF[4]SZ[15]AP[Goban:capture]
;B[hh];W[ig];B[gi];W[hi];B[hj];W[gg];B[fh];W[eg];B[fg];W[gh]
;B[fj];W[fi];B[ej];W[gj];B[fk];W[ih];B[ek];W[dl];B[ik];W[jl]
;B[hk];W[gk];B[if];W[ji];B[gf];W[jk];B[di];W[jj];B[jh];W[jm]
)`;

// Short decisive miniature with enough moves for a review curve.
export const CHESS_PGN = `[Event "Site capture"]
[Site "titpea.com"]
[Date "2026.07.23"]
[White "Player"]
[Black "Stockfish"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5
6. Nxf7 Kxf7 7. Qf3+ Ke6 8. Nc3 Nb4 9. Qe4 c6 10. a3 Na6
11. d4 Kd6 12. Bf4+ Ke7 13. Bxd5 cxd5 14. Nxd5+ Ke8
15. Nf6+ gxf6 16. Qxe5+ Be7 17. Qxe7# 1-0`;

/**
 * Chessboard's saved state for a capture, as an init script (9.0+ keys, no
 * `chess.v1.` prefix): a two-player board holding `pgn`, the panel open, sound
 * off, light wood unless `look` says otherwise. A profile that is not empty
 * also skips the first-run question (10.0).
 */
export function chessboardInit({ pgn, langId, look }) {
  localStorage.setItem(
    "chess.settings",
    JSON.stringify({
      soundOn: false,
      mode: "pvp",
      langId,
      view: "play",
      appearance: "light",
      boardId: "wood",
      ...look,
    }),
  );
  localStorage.setItem("chess.panelOpen", "1");
  localStorage.setItem("chess.save", JSON.stringify({ v: 1, pgn, savedAt: Date.now() }));
}

/** Run Chessboard's Stockfish review; the accuracy line fills in only once every ply is evaluated. */
export async function analyseChessboard(page) {
  // From 17.0 the saved game counts as unfinished (its PGN's "17. Qxe7#" is not mate),
  // so the review button waits behind the tool row's Review key.
  if (!(await page.locator("#an-run").isVisible())) {
    await page.click("#review-open");
    await page.waitForTimeout(300);
  }
  await page.click("#an-run");
  await page.waitForSelector("#acc-line:not([hidden])", { state: "attached", timeout: 300000 });
  await page.waitForTimeout(800);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".wasm": "application/wasm",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

/** Serve an app's src/web on a random local port. */
export async function serveDir(root) {
  const server = http.createServer(async (req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    const filePath = path.join(root, urlPath === "/" ? "/index.html" : urlPath);
    try {
      if (!filePath.startsWith(root)) throw new Error("outside");
      const body = await fs.readFile(filePath);
      res.writeHead(200, { "Content-Type": types[path.extname(filePath)] ?? "application/octet-stream" });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => new Promise((r) => server.close(r)) };
}

/** Goban keeps Paste in its Games dialog (History before v2.0), opened from the ⋯ menu; Paste closes the dialog itself. */
export async function pasteGoban(page, sgf) {
  await page.evaluate((text) => navigator.clipboard.writeText(text), sgf);
  await page.click("#more-btn");
  await page.click("#sgf-slots");
  await page.click("#sgf-paste");
  const confirm = page.locator("#confirm-ok");
  if (await confirm.isVisible().catch(() => false)) await confirm.click();
}

/**
 * Goban sets its interface in the system font. A Linux capture machine has
 * none of the ones it names, so this stands the site's own Inter in for them.
 * The context needs `bypassCSP`.
 */
export async function pinGobanFont(context) {
  const font = new URL("../public/fonts/inter-latin-opsz.2c295d99.woff2", import.meta.url);
  const data = (await fs.readFile(font)).toString("base64");
  await context.addInitScript((src) => {
    const add = () => {
      const style = document.createElement("style");
      style.textContent =
        `@font-face{font-family:"Pinned";font-weight:100 900;src:url(${src}) format("woff2")}` +
        `:root{--font-num:"Pinned",sans-serif !important}` +
        `body,button,input,select{font-family:"Pinned","Noto Sans CJK SC",sans-serif}`;
      document.head.append(style);
    };
    if (document.head) add();
    else document.addEventListener("DOMContentLoaded", add);
  }, `data:font/woff2;base64,${data}`);
}
