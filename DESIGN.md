# Titpea Design Principles (v9)

Titpea is one developer's local-first engineering workshop: 22 tools across four lines (Storage, Agents, Everyday, Games), built for humans and coding agents alike. Since v9 it wears a quiet, architectural visual signature — **Mineral Alabaster × Cobalt Ink**: warm mineral gallery paper (`#fafaf8`; dark obsidian `#0b0d12`), a porcelain horizon band behind the hero (`#f2f4f9`; dark `#0f131d`), obsidian-ink primary actions (`#111318`; dark `#f3f4f7`), refined studio cobalt (`#2549d8`; dark `#7898ff`) for links and craft signals, `1px` hairline-collapsed matrices, and a live interactive studio stage on Home. Every fact about a product is still written once, as data, and every page reads it from there.

History: v2 launch page → v4 one centred column → v6 each thing said once → v7 the catalog as the single source of facts → v8 Apple-style cool-white shelf (capsule nav, washes, tiles, stats band) → **v9 (December 2026)**: Mineral Alabaster × Cobalt Ink (porcelain horizon header & hero, obsidian-ink CTAs, hairline matrices, 4-line interactive Home stage, surfaced Agent-first toolkit, live release velocity). Change settled design decisions in a pull request, never straight on `main`.

## When rules compete

1. Facts and CI floors: contrast, 44px targets, CSP, one source per fact.
2. The reader's job: what the tool changes, where it runs, what it touches.
3. The page shapes below.
4. Craft: optical nesting, machined elevation, bilingual typography, zero visual noise.

## One source per fact

| Fact                                | Lives in                                                        | Read by                                                    |
| ----------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------- |
| Name, summary, eyebrow, copy        | `products/<slug>.ts` (`en`, `zh`)                               | every page, menus, footer, share images                    |
| Line, type, platforms, licence      | `products/<slug>.ts` (product level)                            | the stats band, Home cards and filter, structured data     |
| Version and date                    | `releases.json` (GitHub or PyPI, synced), else `version`        | `versionOf()`: hero pulse, Home, Releases, feed, sitemap   |
| What changed                        | `releaseHighlights` for exactly the current tag, both languages | Releases, feed; none when stale (never raw GitHub text)    |
| First-open step for unsigned builds | `firstOpen` (product) + `ui.firstOpen` (wording)                | the note under the download                                |
| Network level, where data stays     | `privacy`                                                       | the stats band's network figure, the Privacy index         |
| Platform and kind words             | `ui.platforms`, `ui.kinds`; words under figures in `ui.stats`   | everywhere a fact appears                                  |
| Install command and where it works  | `commands.items[].install` (`on`: platforms)                    | the hero's install line, Markdown page, `catalog.json`     |
| How an agent drives it              | `agentAccess` (a command quoted verbatim from the copy)         | Home Agent hub, `/llms.txt`, Markdown page, `catalog.json` |
| Which tool takes which step         | `familyMembers` + `ui.families` roles; `workflows` (handoffs)   | Home's router, family endings, `/llms.txt`                 |

Copy never contains a version, a platform list or a licence: those are facts the page adds. `npm run check` fails on `{version}`, on a product with both a synced and a written version, on highlights in one language only, and warns while highlights describe an older tag.

## Page shape

- **Header.** A full-width translucent porcelain top bar aligned to the 1120px shell under a `1px` hairline: the three-tile mark and wordmark; `Products` (one panel: the four lines side by side, icon and name only); `Releases`, `About`, `GitHub`; language; theme. Under 900px the three page links move to the panel's foot. Product pages swap it, once it scrolls away, for the product's own machined local nav capsule (icon, name, up to four section links, primary action).
- **Footer.** One line under a hairline with a whisper-thin monoline three-tile mark resting on the rule: copyright, then only what the header lacks (Privacy, the feed, `llms.txt` for agents, email). The email is rendered by `Email.astro` inside Cloudflare's `email_off` markers, so the edge never rewrites it; `check:dist` fails on an address outside them.
- **Widths and geometry.** The shell is 1120px; galleries run from the shell's left edge off the right of the window. Sections are parted by 112px of space (80px on phones). Outer-to-inner radius nesting holds everywhere (`20px` outer stage frame → `6px` pad → `14px` inner window; `16px` cards; `999px` pills).
- **Horizons.** Every page hero sits on a calm porcelain horizon (`--hero-bg`); product pages tint it softly with their own `--product-tint` through `--wash` (7% light, 11% dark), separated from the mineral paper below by a single crisp `1px` hairline. Decoration only: text keeps its contrast on the bare page.

### Home

1. **Porcelain Horizon Hero.** Live release pulse pill (derived from `releases.json`); asymmetric 12-column opening (left: eyebrow, `h1`, lede, primary `Explore tools` and secondary `For coding agents` actions; right: restrained Swiss monoline three-plane architectural SVG echoing Titpea's mark); immediately below inside the horizon sits the **4-Line Interactive Studio Stage** (equal tabs for Storage, Agents, Everyday, Games, powered by `home-stage.js`, fixed height with zero jump, graceful static view without JS) and a 4-item trust bar.
2. **Four lines.** A `1px` hairline-collapsed 4-column matrix giving Storage, Agents, Everyday and Games equal standing, each with its live tool count and flagship names, jumping cleanly into the filter below.
3. **Selected work.** The picks (`featured.order`) as a gallery, each its hero screenshot on a tile in its product's colour, then icon, name, eyebrow, claim, and the hero's own caption and release tag.
4. **Built for coding agents.** Derived directly from `agentAccess`: a `1px` hairline 2×3 command matrix beside an obsidian tabbed setup terminal (`Claude Code`, `Codex · Cursor`, `llms.txt`) with `Copy`.
5. **Start from the job & Recent velocity.** The two kits (`familyMembers`) and handoffs (`workflows`) beside a live release ledger showing the five newest synced releases from `releases.json`.
6. **Everything.** A machined segmented control (`All`, the four lines, and `Agent-ready`, wired by `filter.js`; hidden without scripts), then each line's label and its products as machined cards on mineral paper: icon, name, summary, facts line, version in mono.

### Product pages

In order, both languages identical in structure:

1. **Hero**, centred on a softly product-tinted porcelain horizon: the icon (112px), the eyebrow line (name · eyebrow), the `h1`, the lede, the obsidian-ink primary action (carrying the version) and a secondary action; where the README gives one, the install line (`install.js`); the first-open disclosure (only for unsigned builds).
2. **Product object**: a capture whole on a tile (`--tile-fill`, the product's colour), or a demo, mock or terminal at product scale on the same tile; captioned with what it shows, and `Captured at v…` only when that release is not the current one.
3. **Stats band** (on phones and four across, figures step down and wrap inside their column; `qa:pages` fails on overflow down to 360px): up to four figures from facts, privacy and releases.
4. **Gallery**: showcases on product tiles; measured comparisons as report cards inside their tile; paddles page it (`gallery.js`).
5. **Features** as machined cards (three across; two when four or fewer would leave one alone), one to six, never padded.
6. **Get started**: commands verbatim from the README, each in a rounded code panel with Copy and a `$` prompt.
7. **FAQ**: at most three, an accordion on hairlines; an answer is a sentence or two, then `steps` as a list.
8. **Ending**: a family's members with their steps, or up to three other products of the same line, as machined cards under a quiet label (the current page outlined in studio cobalt).

### For agents

Every product page has a Markdown twin at its path plus `.md` (`/sonde.md`, `/zh/sonde.md`), declared with `rel="alternate" type="text/markdown"`; `/llms.txt` indexes them by line, with agent access, the router and the handoffs; `/llms-full.txt` and `/catalog.json` carry the same. All derive from the product files (`lib/pages/machine.ts`); nothing is written for agents alone.

### About, Releases, Privacy

Each opens on its title on the porcelain horizon. **About**: `{count} tools, made by one person.`, the owner's own paragraphs, links, the analytics disclosure. **Releases**: every product with a synced release, newest first, in one machined `.list-panel`: tag, date, notes link, current highlights, four earlier tags; then the products without synced releases. **Privacy**: one table from each product's `privacy`, in the same panel.

## Voice

- Write like an engineer telling a peer what the tool does. Plain sentences; name a tool, service or format in full where it first appears.
- `h1`: one sentence saying what changes for the reader. EN ≤ 52 characters with a period; ZH ≤ 24, no closing punctuation. Never a run of clipped fragments.
- Lede: one or two sentences. Feature: a title of ≤ 6 words, a body that adds to it. FAQ answers: full sentences, steps as a list. The words under a figure: a few words, never a slogan.
- Never drop a qualifier ("only when you ask", conditions); never add a claim the docs lack: no "fast", "seamless", "powerful", no numbers not in the data or the docs.
- Chinese: natural Chinese, full-width punctuation, “” quotes, code in backticks. Say PR, not 拉取请求. A brand keeps one name in both languages; a product with its own Chinese name uses it.

## Type

| Step            | Token              | Size    | Use                                                |
| --------------- | ------------------ | ------- | -------------------------------------------------- |
| Label           | `--text-meta`      | 13px    | facts lines, captions, dates, column labels        |
| Secondary       | `--text-small`     | 15px    | card bodies, eyebrows, menus, words under a figure |
| Reading         | `--text-body`      | 17px    | answers, lists, buttons                            |
| Lede            | `--text-lede`      | 19–22px | the hero's lede                                    |
| Card title      | `--text-heading-s` | 19px    | a card's or gallery item's title, a section's line |
| Section heading | `--text-heading`   | 32–48px | each section; a word in the stats band             |
| Figure          | `--text-stat`      | 40–64px | a number in the stats band                         |
| Title           | `--title-display`  | 42–72px | the page title                                     |
| Product title   | `--title-product`  | 38–64px | a product page's sentence headline                 |

- Only these steps may set a page's font size (`em` allowed). Product mocks keep their app's sizes, never under 12px.
- **One sans** for everything: Inter (then the system face) for Latin, the system CJK face (PingFang, YaHei) for Chinese. Titles and headings bold (700) and tightly tracked in English (−0.035em titles, −0.03em headings); Chinese at 700 with no negative tracking and never a synthesised bold.
- **Mono** for what is typed and for versions. Tabular figures only on versions and clocks.
- Reading text `--ink-2` (≥ 7:1 in both themes).

## Colour and depth

- Tokens only, in `tokens.css`: `--paper` (`#fafaf8`; dark `#0b0d12`), `--paper-raised` (`#f4f4f0`; dark `#12151e`), `--surface` (`#ffffff`; dark `#151923`), `--hero-bg` (`#f2f4f9`; dark `#0f131d`), `--ink` (`#111318`; dark `#f3f4f7`), `--ink-2`, `--muted`, `--faint`, `--line`, `--link` / `--accent` (`#2549d8`; dark `#7898ff`), `--accent-fill` (`#111318`; dark `#f3f4f7`), product `--tint-*`.
- Gradients and shadows live only in `tokens.css` (`--wash`, `--tile-fill`, `--daylight-gradient`, `--elev-*`, `--shadow-*`). Dark elevated surfaces carry a subtle `1px` top specular highlight.
- **Tiles** follow one rule: an even field of the product's colour (`--tile-fill`) with a faint edge (`--tile-edge`), 5% margins on every side, and the whole window centred under `--shadow-tile-shot`. Captures are never cropped, padded with chrome or dimmed.
- No glow, floating badges, emoji or decorative icons on headings. Only restrained architectural monoline SVGs in the hero and footer. Dark mode is first-class.

## Interaction

Menus are `<details>` that close on outside click and Escape. Segmented controls and stage tabs use `aria-pressed` / `aria-selected`. Galleries are focusable regions; paddles disable at either end and hide on touch screens. The local capsule marks the section in view. Copy says `Copied` / `已复制`. Captures open full size in a `<dialog>`. `prefers-reduced-motion` stops motion. No inline script or style (CSP `script-src 'self'; style-src 'self'`).

## Floors

- Contrast 4.5:1 (3:1 for large text and UI), reading text 7:1; targets 44×44px; every image has `alt`; no text outside mocks under 13px.
- WebP with declared size, `-900w` / `-1200w` variants. Non-product pages under 40 KB of CSS. Breakpoints 900px and 640px.
- Share images are drawn from the page copy (`npm run assets:og`); a changed title, headline or summary needs a redraw.

## Review

`check`, `check:dist`, `qa:pages`, `a11y:check` and `visual:check` run on every pull request. Then by eye: does the first screen show real craft and what the tools do? did every qualifier survive? is each fact said once? would anything go without losing meaning?
