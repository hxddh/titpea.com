# Agent notes for Titpea

Bilingual (`en` / `zh`) Astro 7 static site for [titpea.com](https://titpea.com/). No React. Cloudflare Pages. CSP `script-src 'self'; style-src 'self'` — no inline scripts or CSS.

## Read first

- [DESIGN.md](DESIGN.md) — design v11: which file owns each fact (the table under "One source per fact"), the page shapes, voice, type, colour, and review order.
- `src/content/schema.ts` — the whole content model.
- `src/styles/tokens.css` — spacing, type, color, depth. Do not invent parallel tokens; shadows and blur come only from here, and every product's scene (`--scene`, `--on-scene`).

Settled design decisions in DESIGN.md are the owner's. Do not reverse them, and do not push design changes straight to `main`: open a pull request so CI and the owner review them.

**One source per fact.** A product's platforms, licence, type and line are fields of its file; its version comes from `releases.json` (GitHub, PyPI or the Chrome Web Store, synced) or, when nothing syncs, its `version` field; the highest recent version wins when GitHub's "Latest" mark is on an older one (`markedLatest`, and the download then links the tag); never write a version, platform or licence into copy. Pages read facts through `src/lib/pages/facts.ts` (`productFacts`, `versionOf`).

## Where things live

| Path                             | What it holds                                                                                                                      |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `src/content/products/<slug>.ts` | Everything one product page shows, English and Chinese                                                                             |
| `src/content/products/index.ts`  | Site order: one import and one list entry per product                                                                              |
| `src/content/site.ts`            | Site facts and interface copy (nav, Home, About)                                                                                   |
| `src/content/releases.json`      | Latest release per product (GitHub `repo`, PyPI `pypi` or a Chrome extension's id, `chrome`); `npm run releases:sync` refreshes it |
| `src/lib/pages.ts`               | Page models, SEO, nav, routes — derived, never hand-written                                                                        |
| `src/lib/pages/facts.ts`         | Platforms, kind, licence, version, first-open lines for every view                                                                 |
| `src/lib/pages/machine.ts`       | The site for agents: each product as Markdown, `/llms.txt`, `/llms-full.txt`, `/catalog.json`                                      |
| `src/components/product/`        | One component per section kind, plus `visuals/` for hero objects                                                                   |
| `src/styles/`                    | Cascade layers; each page loads only its own sheets (below)                                                                        |

### Styles

`global.css` declares the cascade layers, lowest first — `tokens, base, chrome, components, demos, templates, locale, identity` — and loads on every page: `fonts`, `tokens`, `base`, `chrome`, `shared` (the page language every page uses: the heroes and title roles, the section `.set` and its rows, the scene, facts, text links, code spans), `locale` (Chinese optics) and `identity` (icon plates, display lines). Layer order, not specificity, decides between files, so do not prefix a selector (`html `, a doubled class) to win; put the rule in the right layer.

Everything else is imported by the component that renders it: `home` (HomePage), `about` (AboutPage), `releases` (ReleasesPage), `privacy` (PrivacyPage), `document` (the hand-written privacy policies and the 404), and `visuals`, `demo` and `product` (ProductPage). One route renders every product, so a live demo's sheet (`demo-<name>.css`) is linked by `src/components/product/demo-styles.ts` only on the pages that play it. A stylesheet that is not imported by `global.css` starts with the same `@layer` statement; `npm run check:dist` fails when a page's sheets set the layers up in another order, or when a page off the product pages loads more than 40 KB of CSS.

### Add a product

1. `npm run new:product <slug> -- --type <cli|pi|actions|desktop|mac|extension|game> --line <storage|agents|everyday|games>` writes `src/content/products/<slug>.ts` from a template, adds it to `src/content/products/index.ts` after the last product of its line, and adds a placeholder scene to `tokens.css`. Every placeholder is marked `TODO(new-product)`, and `npm run check` fails while one is left.
2. Write both locales (the closest existing product is the best model; keep the section ids identical across locales) and take the scene from the icon: `--scene`, a flat ground, and `--on-scene`, the text that reads on it at 7:1.
3. Set `platforms` (copy that names a minimum writes `{min:<platform>}`, filled from this field; `npm run check` fails on a written-out "Chrome 138"; a macOS build for Apple silicon only sets `intel`, the tag of the last release for Intel Macs or `false`, and the page says so), `license` and, for an unsigned macOS or Windows build, `firstOpen`. Mark a command that installs it with `install` (and `on`, the platforms its comment names), and set `agentAccess` when its docs give an agent a way in (an MCP server, JSON output, skills); a command named there must appear verbatim in its copy. If it ships GitHub releases, set `repo` and add an entry to `releases.json` (`npm run releases:sync` fills the tag); a PyPI package gets `{ "pypi": "<name>" }` and an extension on the Chrome Web Store `{ "chrome": "<id>" }`, the id its Install link ends with; otherwise set `version: "v1.2.0"`. Write `releaseHighlights` for the current tag in both languages, or Releases shows only the tag and its notes link, and set its `written` date (English block) so the feed shows readers the entry changed.
4. Give it an icon: official artwork as `design/icons/<slug>-official.png`, or a site-designed `design/icons/<slug>.svg` (see `design/icons/README.md`), then `npm run assets:icons`.
5. `npm run assets:og <slug>` renders its share image and records its inputs in `design/og-manifest.json`; `npm run check` fails when a product's title, headline, summary, icon, scene or hero screenshot changes without a redraw.
6. New or replaced screenshots: save as WebP, then `npm run assets:images` writes the `-900w.webp` and `-1200w.webp` variants that `srcset` uses.

Replacing an image under the same file name is fine: the build appends `?v=<content hash>` to every `/assets/` URL (`src/integrations/asset-versions.mjs`), so browsers and the CDN fetch the new bytes.

A new hero object is the only case that needs a component: add a `kind` to `Visual` in `schema.ts` and a file in `components/product/visuals/`.

### Provenance: `asOf`

Screenshot visuals, showcases, `commands.items` (for their `capturedOutput`) and FAQ items take an optional `asOf: "v14.0.0"`: the release tag the capture or answer describes. Set it when you capture a screenshot or output, or write an answer that depends on a version. `npm run check` fails on a value that is not a tag, and warns (without failing) when the product's release in `releases.json` is a major version ahead: one row per product, with a 6-major budget; `npm run check -- --freshness` lists each item so it can be recaptured or rechecked.

`npm run check` also fails when a product names an image or recording under `public/` that does not exist, when an image's declared `width`/`height` differ from the file's own size, and when `tokens.css` lacks the product's scene (`[data-product]` with `--scene` and `--on-scene`) or its text falls under 7:1.

### For agents and other programs

Every product page has a Markdown twin (`/<slug>.md`, `/zh/<slug>.md`); `/llms.txt` indexes them; `/llms-full.txt` and `/catalog.json` carry the same facts. They are endpoints under `src/pages/` that render `src/lib/pages/machine.ts`, so a product's file is still the only place to change. `check:dist` fails when a product page lacks its twin or when any link they carry does not land; the production smoke test fetches each. Family endings read `familyMembers` and `ui.families`; Home's handoffs read `workflows` in `site.ts`, where each step but the last names the file it hands on.

The site's email address is rendered only by `src/components/Email.astro`, inside `<!--email_off-->` markers, so Cloudflare's Scrape Shield never rewrites it; `check:dist` fails on an address outside them.

## After copy, layout, or style changes

```sh
npm run check        # source rules
npm run build
npm run check:dist   # built output rules
```

For layout or rendered copy, also run `npm run preview` and `npm run qa:pages` (three viewports, plus product pages at 360px; it fails on page overflow).

Playwright 1.66 drives Chromium 1259, as CI does. Where the machine only has another Chromium, install the matching one into a folder of its own (`PLAYWRIGHT_BROWSERS_PATH=<dir> npx playwright install chromium`) and run QA with that variable set, or the visual baselines differ by rasterization alone. The same holds for fontconfig: when every glyph on a screen differs, the machine renders text unlike a stock Ubuntu runner (unhinted, say; colour-channel smoothing is switched off in `visual:check`); point `FONTCONFIG_FILE` at a copy of `/etc/fonts/fonts.conf` whose `conf.d` leaves those rules out.

After an intentional visual change to one of the baseline screens (`scripts/visual-targets.json`), refresh them with `VISUAL_BASELINE_PLATFORM=linux npm run visual:approve` on Linux with `fonts-noto-cjk` installed (as CI does). If visual CI fails on font rasterization, replace only the failed files from the `visual-baseline-<sha>` artifact; on a pull request the same screenshots are also pushed to the `captures/pr-<number>` branch, so `git fetch origin captures/pr-<number>` and `git show FETCH_HEAD:<file>.png` work where the artifact cannot be downloaded. CI runs on a pinned `ubuntu-24.04`, so the baselines change only when the image is changed on purpose.

## Ship

When CI is green, merge to `main`. The deploy job syncs release tags, builds, deploys, and runs the production smoke test; once a day a scheduled run checks for new release tags and redeploys only when one changed. The cron is set for 18:17 UTC (02:17 Singapore time), but GitHub starts scheduled runs late, in practice 3 to 6.5 hours late (roughly 21:00–00:45 UTC, 05:00–08:45 Singapore time), so do not count on the exact time.
