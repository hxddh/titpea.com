// App icons for products without their own artwork, and official artwork
// clipped to the site's tile. Sources live in design/icons:
//   <slug>.svg            — site-designed icon (1024×1024 tile)
//   <slug>-official.png   — the product's own icon, masked to the same tile
// Writes public/assets/icons/<slug>.webp at 512px (the shelf and the heroes at 2× and 3×).
//   npm run assets:icons
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const source = "design/icons";
const target = "public/assets/icons";
const size = 512;
const radius = Math.round(size * 0.225);
const mask = Buffer.from(
  `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}"/></svg>`,
);

/**
 * Artwork rounds its corners its own way (a circle, a squircle), so beside the
 * site's radius a sliver of nothing would show. Each row's outermost solid
 * pixels run on to the tile's edges, and the site's mask cuts one shape.
 */
async function toSquare(image: Buffer) {
  const { data, info } = await sharp(image).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const solid = (x: number, y: number) => data[(y * width + x) * 4 + 3] >= 250;
  const under = Buffer.from(data);
  for (let y = 0; y < height; y += 1) {
    let left = 0;
    let right = width - 1;
    while (left < width && !solid(left, y)) left += 1;
    while (right >= 0 && !solid(right, y)) right -= 1;
    if (left > right) continue;
    // A few pixels in, past the edge's own highlight.
    const from = (x: number) => (y * width + Math.min(Math.max(x, 0), width - 1)) * 4;
    for (let x = 0; x < left; x += 1) data.copy(under, (y * width + x) * 4, from(left + 4), from(left + 4) + 4);
    for (let x = right + 1; x < width; x += 1)
      data.copy(under, (y * width + x) * 4, from(right - 4), from(right - 4) + 4);
  }
  return sharp(under, { raw: { width, height, channels: 4 } })
    .composite([{ input: image }])
    .png()
    .toBuffer();
}

/**
 * Store-style artwork pads its tile with transparent margin and a drop
 * shadow (Chrome extension icons use about 75% of the canvas). Crop to the
 * opaque tile so every icon fills the site tile at the same size.
 */
async function opaqueTile(input: string) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = info.width;
  let top = info.height;
  let right = -1;
  let bottom = -1;
  for (let y = 0; y < info.height; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      if (data[(y * info.width + x) * 4 + 3] < 250) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < 0) return { left: 0, top: 0, width: info.width, height: info.height };
  const side = Math.min(right - left + 1, bottom - top + 1);
  return { left, top, width: side, height: side };
}

for (const file of fs.readdirSync(source).sort()) {
  const match = file.match(/^(.+?)(-official)?\.(svg|png)$/);
  if (!match) continue;
  const [, slug] = match;
  const input = path.join(source, file);
  const image = sharp(input, { density: 72 });
  if (file.endsWith(".png")) image.extract(await opaqueTile(input));
  const resized = await toSquare(await image.resize(size, size).png().toBuffer());
  const out = path.join(target, `${slug}.webp`);
  await sharp(resized)
    .composite([{ input: mask, blend: "dest-in" }])
    .webp({ quality: 92 })
    .toFile(out);
  console.log(`${out} (${fs.statSync(out).size} bytes)`);
}
