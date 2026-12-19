# Titpea Personal Site

Astro static site for `titpea.com`: a bilingual (English / Chinese) catalogue of hxddh's software — object storage, coding agents, everyday apps and games. The product list and every product fact live in `src/content/products/` (one file per product, site order in `index.ts`); no page keeps its own list. The same data also builds the files agents read: `/llms.txt`, each product as Markdown (`/<slug>.md`), `/llms-full.txt` and `/catalog.json`.

Needs Node.js 26 or later (`engines` in `package.json`; CI runs 26).

## Commands

```sh
npm install
npm run dev
npm run build
```

## Quality Checks

```sh
npm run check          # product files, copy, releases, share images, style rules, capture freshness
npm run typecheck
npm test
npm run build
npm run check:dist     # CSP, landmarks, structured data, sitemap and feed dates, email shield, agent files
npm run preview -- --host 127.0.0.1 --port 4321
npm run qa:pages       # desktop, tablet, mobile layout and navigation; product pages at 360px
npm run a11y:check
npm run visual:check
```

Each product is one file in `src/content/products/`. Release tags in `src/content/releases.json` are refreshed by `npm run releases:sync`, which CI runs before every build.

See [DESIGN.md](DESIGN.md) for design principles and review rules, and [AGENTS.md](AGENTS.md) for how agents should load that guidance.

## Cloudflare Pages

The site is deployed to the existing Cloudflare Pages project `titpea`.

GitHub Actions builds and deploys on every push to `main`. A daily scheduled run checks product repositories for new release tags and redeploys only when one changed. Its cron is 18:17 UTC (02:17 Singapore time), but GitHub starts scheduled runs hours late, in practice 3 to 6.5 hours after that. Configure this repository secret before running the deployment workflow:

- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token with Cloudflare Pages edit access for the account.

Build settings:

- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: `26`

After the preview domain works, add custom domains in the Pages project:

- `titpea.com`
- `www.titpea.com`

Keep the existing Cloudflare Email Routing records (`MX`, `SPF`, `DKIM`, `DMARC`) unchanged.
