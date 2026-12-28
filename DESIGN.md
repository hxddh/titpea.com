# Titpea Design Principles (v11)

Titpea is one developer's shelf of software, and every piece on it brings its own world. The site itself is black and white: large tight titles, one glass capsule, open space. Colour belongs to the products: each has one flat ground and one text colour (its **scene**), worn on Home, on its own page and on its share image. Every fact about a product is still written once, as data, and every page reads it from there.

History: v6 each thing said once → v7 one source of facts → v8 washes, tiles, a blue button → v9 reverted → v10 scenes, one list → **v11 (December 2026)**: v10's scenes kept, its side-titled list replaced by one centred axis, on which every grid closes. Change it in a pull request, never straight on `main`.

## When rules compete

1. Facts and CI floors: contrast, 44px targets, CSP, one source per fact.
2. The reader's job: what the tool changes, where it runs, what it touches.
3. The page shapes below.
4. Craft: type, spacing, depth, bilingual density.

## One source per fact

| Fact                                | Lives in                                                       | Read by                                                                                                  |
| ----------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Name, summary, eyebrow, copy        | `products/<slug>.ts` (`en`, `zh`)                              | every page, menus, footer, share images                                                                  |
| Line, type, platforms, licence      | `products/<slug>.ts` (product level)                           | the hero's facts line, Home's index, structured data                                                     |
| Version and date                    | `releases.json` (synced), else `version`                       | `versionOf()`: hero, Home, Releases, feed, sitemap                                                       |
| What changed                        | `releaseHighlights` with the tag they describe, both languages | Releases (under their own tag when it is an earlier one), feed (current tag only); never raw GitHub text |
| First-open step for unsigned builds | `firstOpen` (product) + `ui.firstOpen` (wording)               | the note under the download                                                                              |
| Network level, where data stays     | `privacy`                                                      | the hero's facts line, the Privacy index                                                                 |
| Platform and kind words             | `ui.platforms`, `ui.kinds`, `ui.networkFacts`                  | everywhere a fact appears                                                                                |
| Install command and where it works  | `commands.items[].install` (`on`: platforms)                   | the hero's install line, Markdown page, `catalog.json`                                                   |
| Scene: ground and text colour       | `tokens.css`, `[data-product]` (`--scene`, `--on-scene`)       | Home, the product page, the share image                                                                  |
| How an agent drives it              | `agentAccess` (a command quoted verbatim from the copy)        | `/llms.txt`, Markdown page, `catalog.json`                                                               |
| Which tool takes which step         | `familyMembers` + `ui.families` roles; `workflows` (handoffs)  | Home's handoffs, family endings, `/llms.txt`                                                             |

Copy never contains a version, a platform list or a licence: those are facts the page adds. `npm run check` fails on `{version}`, on a product with both a synced and a written version, on highlights in one language only, and warns while highlights describe an older tag.

## Page shape

- **Header.** One glass capsule as wide as what it holds, centred, 12px from the top: mark and wordmark; `Products` (one panel: the four lines side by side, icon and name only); `Releases`, `About`, `GitHub`; language; theme. Under 900px the three page links move to the panel's foot. Product pages swap it, once it scrolls away, for the product's own capsule (icon, name, up to four section links, the action in the product's colour).
- **Footer.** One line: copyright, then only what the header lacks (Privacy, the feed, `llms.txt` for agents, email). `Email.astro` renders the address inside Cloudflare's `email_off` markers; `check:dist` fails on an address outside them.
- **Widths.** Text 1200px (`--shell`), pictures 1320px (`--wide`), scenes 1400px. Sections are parted by `--section-y` (88–168px).
- **The scene** (`.scene.on-scene`): a flat ground with 28px corners, text and a picture. `.on-scene` remaps the page's own names (`--ink`, `--accent-fill`, `--line`…) to the product's, so a button or a command line on it needs no second rule. A picture never stands inside `.on-scene` with an interface of its own to draw.
- **The section** (`.set`): a centred heading (30–48px) and at most one line under it, then its body, parted from its neighbours by space alone, no hairline between them. Words, commands and questions keep 800px; a grid takes the text's width.
- **Two grids, and both close.** No row of either ends in a hole. `.feature-points`: a claim (19px) and what stands behind it, left-aligned on a quiet tile; three across, a pair or four in twos, five as three over two. `.rows`: products as a shelf, each its icon (72px), name, line and facts on its own axis: four, five or three across by count, a short last row centred. A phone reads the shelf as a list. No side titles.

### Home

Title, lede, then **the shelf**: every product's icon, eleven to a row (six on phones); pointing at one lifts it, dims the rest and names it on the line below, which otherwise links to About. Then **the scenes** (`featured`, four to eight, half-width ones in pairs): icon, name, the product's headline, and a picture. One composition: name, claim, then the picture centred in a window that runs off the scene's lower edge, pictures of a pair starting level. The window (`frame`) shows the telling part, cut where the app has an edge; key art fills its scene, the text on its sky. A tool with no screen shows its page's own chart (`chart`), dated. Only Home crops a capture; a scene names its picture's release when it is not the current one, and says when it is not a plain capture. Then **the handoffs**: a quiet card each (`--paper-raised`, the scene's corners), a line running from icon to icon with the format on it; only real input and output, and last, across both, the commands that connect the MCP servers. Then **everything**: each line's name over its products as `.rows`: icon, name, summary, version and platforms.

### Product pages

In order, both languages identical in structure:

1. **Hero**, centred on the product's ground, which runs up behind the capsule: icon (88px), name and eyebrow, `h1`, lede, the primary action (the text colour filled, carrying the version when it downloads one) and an outlined second one; **one facts line** (platforms, network use linking to its Privacy row, licence, the version and the source when no action gives them); the install line where the README has one (`install.js` picks the reader's system); the first-open disclosure for unsigned builds.
2. **The product itself** hangs over the ground's lower edge: the capture whole, or a demo, a terminal or the menu bar at product scale, drawing its own window; under it what it shows, and `Captured at v…` only when that release is not the current one.
3. **Showcases**, one after another, never a carousel: heading and its line centred like the hero, the capture whole across the page (a squarer window at 1080px). Tall captures (a phone, a popup) stand on the product's scene, two to a row; a close-up stands there alone with its words beside it, near the size the app draws it. A recording's Pause sits on the line under it, never over the app. A chart takes the text's width.
4. **The sections**: a live demo where there is one, features (one to six, never padded), Get started (commands verbatim from the README, each with Copy), at most three questions (the first open), then the family's tools with their steps or up to three products of the same line.

### For agents

Every product page has a Markdown twin at its path plus `.md` (`/sonde.md`, `/zh/sonde.md`), declared with `rel="alternate" type="text/markdown"`; `/llms.txt` indexes them by line, with agent access, the router and the handoffs; `/llms-full.txt` and `/catalog.json` carry the same. All derive from the product files (`lib/pages/machine.ts`).

### About, Releases, Privacy, 404

Each opens on its centred title; the 404 repeats Home's shelf under its two ways home. **About**: `{count} tools, made by one person.`, the owner's own paragraphs in one column, the links, the analytics disclosure. **Releases**: every product with a synced release, newest first, under its day: the date once at the left, staying while its releases pass; at the right each product with its tag, highlights, the notes link and four earlier tags; then the products without synced releases. **Privacy**: one table from each product's `privacy`, on hairlines.

## Voice

- Write like an engineer telling a peer what the tool does. Plain sentences; name a tool, service or format in full where it first appears.
- `h1`: one sentence saying what changes for the reader. EN ≤ 52 characters with a period; ZH ≤ 24, no closing punctuation.
- Lede: one or two sentences. Feature: a title of ≤ 6 words, a body that adds to it. FAQ answers: full sentences, steps as a list.
- Never drop a qualifier ("only when you ask", conditions); never add a claim the docs lack: no "fast", "seamless", "powerful", no numbers not in the data or the docs.
- Chinese: natural Chinese, full-width punctuation, “” quotes, code in backticks. Say PR, not 拉取请求. A brand keeps one name in both languages; a product with its own Chinese name uses it.

## Type

| Step            | Token              | Size    | Use                                             |
| --------------- | ------------------ | ------- | ----------------------------------------------- |
| Label           | `--text-meta`      | 13px    | facts, captions, a release's tag                |
| Secondary       | `--text-small`     | 15px    | a row's line, menus                             |
| Reading         | `--text-body`      | 17px    | answers, feature bodies, row names, buttons     |
| Lead item       | `--text-heading-s` | 19px    | a feature's claim, a question, a release's name |
| Lede            | `--text-lede`      | 19–23px | under a title; About's words                    |
| List title      | `--text-title`     | 24px    | a line's name on Home, a handoff, a day         |
| Scene title     | `--text-scene`     | 28–42px | a claim on a scene                              |
| Section heading | `--text-heading`   | 30–48px | every section, a showcase                       |
| Product title   | `--title-product`  | 40–76px | a product page's headline                       |
| Title           | `--title-display`  | 44–92px | the title of Home, About, Releases and Privacy  |

- Only these steps may set a page's font size (`em` allowed). Product mocks keep their app's sizes, never under 12px.
- **One sans**: SF Pro on Apple systems, Inter with its optical-size axis everywhere else (both take a tighter display cut at title sizes by themselves), the system CJK face for Chinese. Titles and headings 600, tracked in English (−0.028em titles, −0.024em headings); Chinese 600 with no tracking and never a synthesised bold.
- **Line breaks** are decided at build time (`src/lib/typeset.ts`): a hyphenated word or a name with its number stays whole, Chinese breaks only between words and ends a paragraph on four characters, English two words, a Chinese title never leaves 「下」 or 「的修复」 behind a Latin name, and a command wraps between its words or at a slash. Product copy reaches the page through `Prose`, a command through `CommandLine`.
- **Mono** (SF Mono or Menlo; Geist Mono elsewhere) only for what is typed: commands, code, terminals. Versions are sans with tabular figures; nothing else takes them, since in Inter they also widen hyphens.

## Colour and depth

- Tokens only, in `tokens.css`, each theme pair in one `light-dark()`: `--paper` (#ffffff; #0b0b0d), `--paper-raised`, `--ink`, `--ink-2` (reading text, 7:1), `--muted`, `--line`. Controls are ink; on a scene they take its text colour. There is no site accent. Controls inside a demo or mock belong to the app and keep `--app-accent`.
- **Scenes** are the same in both themes. Take the ground from the product's icon or its own screen, dark enough for white text or light enough for a deep tint of itself. `npm run check` holds text on it to 7:1 and the softer text to 4.5:1. Two neighbours on Home never share a hue.
- **A terminal** is the one dark object of the site, the same in both themes (`--term-*`): title bar, prompt, output, nothing invented in it. Pulse's menu bar and panel follow the page's theme, as macOS does.
- No gradients, washes or glow. Two shadows: `--shadow-shot` under a picture, `--shadow-panel` under a menu. Radii: 28px scenes, 16px captures and rows, pills for buttons and capsules. Glass only on the two capsules; over a product's ground the header's is an outline in the scene's text colour.
- On its own page a capture is never cropped, padded or dimmed; phones enlarge it. No badges, emoji or icons on headings. Dark mode is first-class.

## Interaction

Menus are `<details>` that close on outside click and Escape. The local capsule marks the section in view. Copy says `Copied` / `已复制`. Captures open full size in a `<dialog>`. **Motion** is CSS alone, brief, and only without `prefers-reduced-motion: reduce`: pages cross-fade (`@view-transition`) and the pressed icon flies to its place on the product's page (named through `:focus`, so only one has the name); Home's icons land one after another; scenes settle as they enter; a product rises over its ground. Text never waits for motion. No inline script or style (CSP `script-src 'self'; style-src 'self'`).

## Floors

- Contrast 4.5:1 (3:1 for large text and UI), reading text 7:1; targets 44×44px; every image has `alt`.
- WebP with declared size, `-900w` / `-1200w` variants. Non-product pages under 40 KB of CSS. Breakpoints 900px and 640px.
- Share images are drawn from the page copy (`npm run assets:og`); a changed title, headline, summary or scene needs a redraw.

## Review

`check`, `check:dist`, `qa:pages`, `a11y:check` and `visual:check` run on every pull request. `check` prints a freshness table of captures and claims that trail their release (`asOf`). The feed's `<updated>` and the sitemap's `<lastmod>` read one date (`updatedOf`: the release, or later highlights). Then by eye: does the first screen say what the product changes and where it runs? did every qualifier survive? is each fact said once?
