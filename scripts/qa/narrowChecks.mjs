import { baseUrl, screenshotName, outDir } from "./config.mjs";
import { visit } from "./browser.mjs";

/** The narrowest phone QA covers (360px): product pages only, for overflow. */
export const narrowViewport = { name: "narrow", width: 360, height: 800 };

export async function checkNarrowRoute(page, route) {
  await visit(page, new URL(route.path, baseUrl), "narrow route", { images: false });
  const metrics = {
    overflow: await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  };
  const screenshot = screenshotName(narrowViewport.name, route.path);
  if (metrics.overflow > 1) {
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
