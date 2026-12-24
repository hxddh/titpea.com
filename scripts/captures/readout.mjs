// Readout's site images, cut from the repository's own screenshot gallery
// (docs/screenshots/, real 2x captures on macOS). The gallery places each
// window on a cream backdrop with a drop shadow; the site shows the window,
// edge to edge, and rounds it itself: the backdrop left outside the window's
// round corners takes the colour the window has beside them.
//   node scripts/captures/readout.mjs ../readout   (a checkout at the release, e.g. v6.0.0)
// Bounds fit the v7.0.0 gallery; a new gallery may place the window
// elsewhere: check the corners of the written files before committing.
import path from "node:path";
import sharp from "sharp";

const repo = path.resolve(process.argv[2] ?? "../readout");
const shots = path.join(repo, "docs/screenshots");
/** The window's corner radius in the gallery, with a pixel of its edge. */
const RADIUS = 38;
// [gallery file, site file, left, top, width, height]
const crops = [
  ["01-live-reading-en", "readout-live-en", 124, 231, 2512, 1346],
  ["05-chinese-reader-zh", "readout-live-zh", 124, 231, 2512, 1346],
  ["02-what-changed-en", "readout-changed-en", 124, 231, 2512, 1346],
  ["04-tabs-en", "readout-tabs-en", 124, 249, 2512, 1309],
];

for (const [from, to, left, top, width, height] of crops) {
  const { data, info } = await sharp(path.join(shots, `${from}.png`))
    .extract({ left, top, width, height })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const at = (x, y) => (y * width + x) * info.channels;
  for (const right of [false, true])
    for (const bottom of [false, true]) {
      const px = (x, y) => at(right ? width - 1 - x : x, bottom ? height - 1 - y : y);
      const beside = px(RADIUS, 4);
      const fill = Uint8Array.from([data[beside], data[beside + 1], data[beside + 2]]);
      for (let y = 0; y < RADIUS; y += 1)
        for (let x = 0; x < RADIUS; x += 1)
          if (Math.hypot(RADIUS - x, RADIUS - y) > RADIUS - 1.5) data.set(fill, px(x, y));
    }
  await sharp(data, { raw: { width, height, channels: info.channels } })
    .webp({ quality: 84 })
    .toFile(`public/assets/${to}.webp`);
  console.log(`public/assets/${to}.webp ${width}×${height}`);
}
console.log("Then: npm run assets:images");
