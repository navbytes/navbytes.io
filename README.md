# navbytes.io

Landing page and subdomain directory for **[navbytes.io](https://navbytes.io)** — showcasing native iPhone & iPad apps, macOS tools, open-source developer utilities, and every live `*.navbytes.io` host.

Hosted on **Cloudflare Workers with Static Assets** (`navbytes-site`).

## Adding a New App or Subdomain

Edit one file: [`data/catalog.json`](data/catalog.json).

Then rebuild and deploy:

```bash
npm run build   # regenerates public/index.html, 404.html, sitemap.xml, robots.txt, llms.txt
npm test        # validates catalog URLs, icons, SEO metadata, and generated artifacts
npm run deploy  # deploys to navbytes.io and www.navbytes.io via Wrangler
```

## Structure

- `data/catalog.json` — single source of truth for iOS apps, macOS/web/OSS tools, and the `*.navbytes.io` host directory
- `scripts/build.mjs` — zero-dependency static generator (HTML, JSON-LD, sitemap, robots, `llms.txt`)
- `scripts/generate-assets.py` — regenerates `og.png`, `apple-touch-icon.png`, and `favicon-96.png`
- `src/index.ts` — tiny Cloudflare Worker handling `www` → apex `301` redirect, trailing-slash normalization, security headers, and `404.html`
- `public/` — built static site and self-hosted app icons
- `tests/site.test.mjs` — Node built-in test runner checks
