// Responsive screenshots: when `npm run assets:images` has written
// `-<width>w.webp` siblings for a public image, offer them through srcset.
import fs from "node:fs";

const variantWidths = [900, 1200];

export function srcsetFor(src: string, width: number): string | undefined {
  const variants = variantWidths
    .map((variantWidth) => ({ variantWidth, path: src.replace(/\.(webp|png|jpg)$/, `-${variantWidth}w.webp`) }))
    .filter(({ path }) => path !== src && fs.existsSync(`public${path}`));
  if (variants.length === 0) return undefined;
  return [...variants.map(({ path, variantWidth }) => `${path} ${variantWidth}w`), `${src} ${width}w`].join(", ");
}

/** A capture across the page: never wider than --wide (1320px). */
export const wideShotSizes = "(max-width: 1352px) calc(100vw - 32px), 1320px";

/** A tall capture (a phone, a popup, a side panel) renders at most 380px wide. */
export const portraitShotSizes = "380px";
