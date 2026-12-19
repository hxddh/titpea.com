// Overflow inside a cell, which the page's scrollWidth never sees: a figure in
// the stats band that runs past its column runs into the next one, while the
// page itself still fits the window.
import { baseUrl, screenshotName, outDir } from "./config.mjs";
import { visit } from "./browser.mjs";

/** Runs in the page: every stats figure whose text runs past its own cell. */
export function statCellOverflow() {
  return Array.from(document.querySelectorAll(".stats .stat")).flatMap((cell) => {
    const figure = cell.querySelector("b");
    if (!figure) return [];
    const box = cell.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(figure);
    const lines = Array.from(range.getClientRects());
    if (lines.length === 0) return [];
    const left = Math.min(...lines.map((line) => line.left));
    const right = Math.max(...lines.map((line) => line.right));
    return left < box.left - 1 || right > box.right + 1
      ? [`"${figure.textContent.trim()}" is ${Math.round(right - left)}px in a ${Math.round(box.width)}px cell`]
      : [];
  });
}

/** The narrowest phone QA covers (360px): product pages only, for overflow of the page and of its cells. */
export const narrowViewport = { name: "narrow", width: 360, height: 800 };

export async function checkNarrowRoute(page, route) {
  await visit(page, new URL(route.path, baseUrl), "narrow route", { images: false });
  const metrics = {
    overflow: await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
    statOverflow: await page.evaluate(statCellOverflow),
  };
  const screenshot = screenshotName(narrowViewport.name, route.path);
  if (metrics.overflow > 1 || metrics.statOverflow.length > 0) {
    await page.locator(".stats").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${outDir}/${screenshot}` });
  }
  return {
    viewport: narrowViewport.name,
    path: `${route.path} narrow`,
    screenshot,
    nav: "none",
    mobile: "flex",
    h1: "narrow",
    h1Lines: 1,
    anchorCount: 0,
    textOk: true,
    ...metrics,
  };
}
