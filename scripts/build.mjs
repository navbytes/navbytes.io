import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const catalog = JSON.parse(fs.readFileSync(path.join(rootDir, "data", "catalog.json"), "utf8"));

const BUILD_DATE = new Date().toISOString().slice(0, 10);

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const TOOL_GLYPHS = {
  stackbar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="4.5" rx="1.5"/><rect x="3" y="10.75" width="18" height="4.5" rx="1.5"/><rect x="3" y="17.5" width="12" height="3.5" rx="1.5"/></svg>`,
  kundalika: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M12 3.5L20.5 12L12 20.5L3.5 12Z"/><path d="M3.5 3.5L20.5 20.5M20.5 3.5L3.5 20.5"/></svg>`,
  roost: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M10.5 4v16M10.5 12H21M6 9l2 2-2 2"/></svg>`,
  ghtui: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6.5" cy="6.5" r="2.2"/><circle cx="17.5" cy="6.5" r="2.2"/><circle cx="6.5" cy="17.5" r="2.2"/><path d="M6.5 8.7v6.6M17.5 8.7c0 4.5-3.5 4.8-11 4.8"/></svg>`,
  nt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7l2 2 3.5-3.5M13.5 7.5H20M5 13l2 2 3.5-3.5M13.5 13.5H20M5 19h15"/></svg>`,
  pacify: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5Z"/></svg>`,
};

const ARROW_UP_RIGHT = `<svg class="ico-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6"/></svg>`;

const GITHUB_ICON = `<svg class="ico-inline" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0.5a7.5 7.5 0 0 0-2.37 14.62c.38.07.51-.16.51-.36v-1.39c-2.09.45-2.53-.89-2.53-.89-.34-.87-.83-1.1-.83-1.1-.68-.47.05-.46.05-.46.75.05 1.15.77 1.15.77.67 1.15 1.76.82 2.19.62.07-.48.26-.82.48-1.01-1.67-.19-3.42-.83-3.42-3.71 0-.82.29-1.49.77-2.02-.08-.19-.33-.95.07-1.99 0 0 .63-.2 2.06.77a7.17 7.17 0 0 1 3.76 0c1.43-.97 2.06-.77 2.06-.77.4 1.04.15 1.8.07 1.99.48.53.77 1.2.77 2.02 0 2.89-1.76 3.52-3.43 3.71.27.23.51.69.51 1.39v2.06c0 .2.14.44.52.36A7.5 7.5 0 0 0 8 0.5Z"/></svg>`;

const APPLE_ICON = `<svg class="ico-inline" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M11.18 8.33c-.01-1.57 1.28-2.33 1.34-2.37-.73-1.07-1.87-1.21-2.27-1.23-.96-.1-1.89.57-2.38.57-.5 0-1.26-.56-2.07-.54-1.06.02-2.05.62-2.59 1.57-1.12 1.93-.29 4.78.79 6.34.53.76 1.16 1.62 1.99 1.59.8-.03 1.1-.51 2.07-.51.96 0 1.24.51 2.08.5.86-.02 1.4-.77 1.92-1.54.61-.88.86-1.74.87-1.79-.02-.01-1.73-.66-1.75-2.59ZM9.62 3.72c.44-.53.74-1.27.66-2.01-.64.03-1.42.43-1.88.96-.41.47-.77 1.22-.67 1.94.71.06 1.45-.36 1.89-.89Z"/></svg>`;

const THEME_ICONS = `
<svg class="ico-sun" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="3.2"/><path d="M9 1.8v1.7M9 14.5v1.7M1.8 9h1.7M14.5 9h1.7M3.9 3.9l1.2 1.2M12.9 12.9l1.2 1.2M14.1 3.9l-1.2 1.2M5.1 12.9l-1.2 1.2"/></svg>
<svg class="ico-moon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.8 11.4A6.2 6.2 0 0 1 6.6 3.2a6.4 6.4 0 1 0 8.2 8.2Z"/></svg>`;

function renderAppCard(app) {
  const featuredClass = app.featured ? " card-featured" : "";
  const highlights = (app.highlights || [])
    .map((h) => `<span class="tag">${esc(h)}</span>`)
    .join("");
  const secondaryBtn = app.secondaryUrl
    ? `<a class="btn btn-subtle" href="${esc(app.secondaryUrl)}" target="_blank" rel="noopener">${esc(app.secondaryLabel || "Docs")} ${ARROW_UP_RIGHT}</a>`
    : "";

  return `
  <article class="card app-card${featuredClass}" data-group="${esc(app.group)}" style="--card-accent:${esc(app.accent)}">
    <div class="card-top">
      <div class="app-identity">
        <img class="app-icon" src="${esc(app.icon)}" alt="${esc(app.name)} app icon" width="56" height="56" loading="lazy" decoding="async">
        <div class="app-title-block">
          <div class="card-title-row">
            <h3 class="card-title">${esc(app.name)}</h3>
            ${app.featured ? `<span class="badge-featured">Flagship</span>` : ""}
          </div>
          <p class="card-meta">${esc(app.category)} · ${esc(app.platform)}</p>
        </div>
      </div>
      <a class="host-pill" href="${esc(app.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(app.host)}">${esc(app.host)} ${ARROW_UP_RIGHT}</a>
    </div>
    <p class="card-tagline">${esc(app.tagline)}</p>
    <p class="card-desc">${esc(app.description)}</p>
    ${highlights ? `<div class="tag-row">${highlights}</div>` : ""}
    <div class="card-actions">
      <a class="btn btn-primary" href="${esc(app.url)}" target="_blank" rel="noopener">Visit site ${ARROW_UP_RIGHT}</a>
      <a class="btn btn-outline" href="${esc(app.appStoreUrl)}" target="_blank" rel="noopener">${APPLE_ICON} App Store</a>
      ${secondaryBtn}
    </div>
  </article>`;
}

function renderToolCard(tool) {
  const glyph = TOOL_GLYPHS[tool.glyph] || TOOL_GLYPHS.stackbar;
  const repoBtn =
    tool.repoUrl && tool.repoUrl !== tool.url
      ? `<a class="btn btn-outline" href="${esc(tool.repoUrl)}" target="_blank" rel="noopener">${GITHUB_ICON} Source</a>`
      : "";
  const primaryLabel = tool.url.includes("github.com") ? `${GITHUB_ICON} GitHub` : `Open site ${ARROW_UP_RIGHT}`;

  return `
  <article class="card tool-card" data-group="${esc(tool.group)}" style="--card-accent:${esc(tool.accent)}">
    <div class="card-top">
      <div class="app-identity">
        <div class="tool-icon" aria-hidden="true">${glyph}</div>
        <div class="app-title-block">
          <h3 class="card-title">${esc(tool.name)}</h3>
          <p class="card-meta">${esc(tool.platform)}</p>
        </div>
      </div>
      <a class="host-pill" href="${esc(tool.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(tool.host)}">${esc(tool.host)} ${ARROW_UP_RIGHT}</a>
    </div>
    <p class="card-tagline">${esc(tool.tagline)}</p>
    <p class="card-desc">${esc(tool.description)}</p>
    <div class="card-actions">
      <a class="btn btn-subtle" href="${esc(tool.url)}" target="_blank" rel="noopener">${primaryLabel}</a>
      ${repoBtn}
    </div>
  </article>`;
}

function renderDirectoryRow(entry, index) {
  const num = String(index + 1).padStart(2, "0");
  return `
    <a class="dir-row" href="${esc(entry.url)}" target="_blank" rel="noopener">
      <span class="dir-num">${num}</span>
      <span class="dir-host">${esc(entry.host)}</span>
      <span class="dir-kind">${esc(entry.kind)}</span>
      <span class="dir-summary">${esc(entry.summary)}</span>
      <span class="dir-go" aria-hidden="true">${ARROW_UP_RIGHT}</span>
    </a>`;
}

function buildJsonLd() {
  const softwareItems = catalog.apps.map((app, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "MobileApplication",
      name: app.name,
      description: app.description,
      url: app.url,
      downloadUrl: app.appStoreUrl,
      operatingSystem: "iOS, iPadOS",
      applicationCategory: app.category,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@id": `${catalog.site.url}/#org`,
      },
    },
  }));

  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${catalog.site.url}/#org`,
          name: catalog.site.name,
          url: catalog.site.url,
          logo: `${catalog.site.url}/apple-touch-icon.png`,
          founder: {
            "@type": "Person",
            name: catalog.site.author,
            sameAs: [catalog.site.github],
          },
          sameAs: [catalog.site.github, ...catalog.apps.map((a) => a.url)],
        },
        {
          "@type": "WebSite",
          "@id": `${catalog.site.url}/#website`,
          url: catalog.site.url,
          name: catalog.site.name,
          description: catalog.site.description,
          publisher: { "@id": `${catalog.site.url}/#org` },
        },
        {
          "@type": "ItemList",
          name: "navbytes iOS & iPadOS Apps",
          itemListElement: softwareItems,
        },
      ],
    },
    null,
    2
  );
}

const CSS = `
:root {
  color-scheme: light dark;
  --bg: #F6F4EF;
  --bg-wash: radial-gradient(75% 48% at 50% 0%, rgba(200, 90, 43, 0.085) 0%, rgba(246, 244, 239, 0) 100%);
  --surface: #FFFFFF;
  --surface-subtle: #EEEAE1;
  --ink: #14161A;
  --ink-2: #4D5361;
  --ink-3: #6D7484;
  --line: rgba(20, 22, 26, 0.09);
  --line-strong: rgba(20, 22, 26, 0.18);
  --accent: #C85A2B;
  --accent-ink: #FFFFFF;
  --accent-soft: rgba(200, 90, 43, 0.10);
  --live: #15803D;
  --shadow-card: 0 1px 2px rgba(20, 22, 26, 0.04), 0 8px 24px -12px rgba(20, 22, 26, 0.08);
  --shadow-hover: 0 2px 6px rgba(20, 22, 26, 0.06), 0 16px 34px -14px rgba(20, 22, 26, 0.14);
  --radius-lg: 20px;
  --radius-md: 12px;
  --radius-pill: 999px;
  --font-serif: "Newsreader", Georgia, "Times New Roman", serif;
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #0D0F13;
    --bg-wash: radial-gradient(75% 48% at 50% 0%, rgba(232, 130, 85, 0.11) 0%, rgba(13, 15, 19, 0) 100%);
    --surface: #151820;
    --surface-subtle: #1C202B;
    --ink: #F2EFE9;
    --ink-2: #A2A9B8;
    --ink-3: #7A8294;
    --line: rgba(255, 255, 255, 0.085);
    --line-strong: rgba(255, 255, 255, 0.18);
    --accent: #E88255;
    --accent-ink: #120E0C;
    --accent-soft: rgba(232, 130, 85, 0.14);
    --live: #34D399;
    --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.3), 0 10px 26px -14px rgba(0, 0, 0, 0.55);
    --shadow-hover: 0 2px 8px rgba(0, 0, 0, 0.4), 0 18px 36px -14px rgba(0, 0, 0, 0.72);
  }
}

:root[data-theme="dark"] {
  --bg: #0D0F13;
  --bg-wash: radial-gradient(75% 48% at 50% 0%, rgba(232, 130, 85, 0.11) 0%, rgba(13, 15, 19, 0) 100%);
  --surface: #151820;
  --surface-subtle: #1C202B;
  --ink: #F2EFE9;
  --ink-2: #A2A9B8;
  --ink-3: #7A8294;
  --line: rgba(255, 255, 255, 0.085);
  --line-strong: rgba(255, 255, 255, 0.18);
  --accent: #E88255;
  --accent-ink: #120E0C;
  --accent-soft: rgba(232, 130, 85, 0.14);
  --live: #34D399;
  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.3), 0 10px 26px -14px rgba(0, 0, 0, 0.55);
  --shadow-hover: 0 2px 8px rgba(0, 0, 0, 0.4), 0 18px 36px -14px rgba(0, 0, 0, 0.72);
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }

body {
  margin: 0;
  background-color: var(--bg);
  background-image: var(--bg-wash);
  background-repeat: no-repeat;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a { color: inherit; text-decoration: none; }
a:focus-visible, button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 8px;
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 12px;
  background: var(--ink);
  color: var(--bg);
  padding: 10px 16px;
  border-radius: 10px;
  font-weight: 600;
  z-index: 100;
}
.skip-link:focus { left: 16px; }

.wrap {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 30;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  border-bottom: 1px solid var(--line);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 650;
  font-size: 16px;
  letter-spacing: -0.02em;
  min-height: 44px;
}

.brand-mark {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--ink);
  color: var(--bg);
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.04em;
}

.nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav a {
  padding: 10px 12px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ink-2);
  font-size: 14px;
  font-weight: 500;
  border-radius: 10px;
  transition: color 0.16s ease, background 0.16s ease;
}
.nav a:hover {
  color: var(--ink);
  background: var(--surface-subtle);
}

.theme-btn {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink-2);
  width: 40px;
  height: 40px;
  min-width: 44px;
  min-height: 44px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;
}
.theme-btn:hover {
  border-color: var(--line-strong);
  color: var(--ink);
}
.theme-btn svg { width: 17px; height: 17px; }
.ico-sun { display: none; }
.ico-moon { display: block; }
:root[data-theme="dark"] .ico-sun { display: block; }
:root[data-theme="dark"] .ico-moon { display: none; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .ico-sun { display: block; }
  :root:not([data-theme="light"]) .ico-moon { display: none; }
}

/* Hero */
.hero {
  padding: 68px 0 40px;
  border-bottom: 1px solid var(--line);
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-3);
  margin: 0 0 18px;
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--live);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--live) 22%, transparent);
}

.hero h1 {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(2.4rem, 5.4vw, 3.85rem);
  line-height: 1.06;
  letter-spacing: -0.025em;
  margin: 0 0 20px;
  max-width: 17ch;
}

.hero h1 em {
  font-style: italic;
  color: var(--accent);
}

.hero-sub {
  font-size: clamp(1rem, 1.8vw, 1.15rem);
  line-height: 1.62;
  color: var(--ink-2);
  max-width: 58ch;
  margin: 0 0 32px;
}

.hero-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink-2);
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 500;
  padding: 0 15px;
  min-height: 44px;
  border-radius: var(--radius-pill);
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  transition: all 0.16s ease;
}

.filter-btn .count {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--ink-3);
}

.filter-btn:hover {
  border-color: var(--line-strong);
  color: var(--ink);
}

.filter-btn[aria-pressed="true"] {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--bg);
}

.filter-btn[aria-pressed="true"] .count {
  color: color-mix(in srgb, var(--bg) 72%, transparent);
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 18px;
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--ink-3);
}

/* Sections */
.section {
  padding: 52px 0;
  border-bottom: 1px solid var(--line);
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 26px;
  flex-wrap: wrap;
}

.section-title-wrap {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.section-num {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  font-weight: 600;
}

.section h2 {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(1.65rem, 3vw, 2.15rem);
  letter-spacing: -0.02em;
  margin: 0;
  line-height: 1.15;
}

.section-note {
  margin: 0;
  font-size: 14px;
  color: var(--ink-3);
}

/* Grids & Cards */
.grid-apps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.grid-tools {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: var(--shadow-card);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
  border-color: var(--line-strong);
  box-shadow: var(--shadow-hover);
}

.card-featured {
  grid-column: span 2;
  background:
    radial-gradient(60% 120% at 100% 0%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, transparent 65%),
    var(--surface);
  padding: 26px;
}

.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.app-identity {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.app-icon {
  width: 56px;
  height: 56px;
  border-radius: 13px;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.12);
}

.tool-icon {
  width: 44px;
  height: 44px;
  border-radius: 11px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: color-mix(in srgb, var(--card-accent, var(--accent)) 12%, var(--surface-subtle));
  color: var(--card-accent, var(--accent));
  border: 1px solid color-mix(in srgb, var(--card-accent, var(--accent)) 22%, transparent);
}
.tool-icon svg { width: 21px; height: 21px; }

.app-title-block { min-width: 0; }

.card-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-title {
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.02em;
  margin: 0;
  line-height: 1.25;
}

.badge-featured {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: var(--radius-pill);
  background: var(--accent-soft);
  color: var(--accent);
}

.card-meta {
  font-size: 12.5px;
  color: var(--ink-3);
  margin: 2px 0 0;
}

.host-pill {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--ink-2);
  background: var(--surface-subtle);
  border: 1px solid var(--line);
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: border-color 0.16s ease, color 0.16s ease;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.host-pill:hover {
  border-color: var(--line-strong);
  color: var(--ink);
}

.card-tagline {
  margin: 0;
  font-size: 15.5px;
  font-weight: 550;
  letter-spacing: -0.01em;
  color: var(--ink);
  line-height: 1.38;
}

.card-desc {
  margin: 0;
  font-size: 14px;
  color: var(--ink-2);
  line-height: 1.58;
}

.card-featured .card-desc { max-width: 66ch; }

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-2);
  background: var(--surface-subtle);
  padding: 4px 9px;
  border-radius: 7px;
}

.card-actions {
  margin-top: auto;
  padding-top: 4px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 550;
  border: 1px solid transparent;
  transition: all 0.16s ease;
}

.btn-primary {
  background: var(--ink);
  color: var(--bg);
}
.btn-primary:hover { opacity: 0.88; }

.btn-outline {
  background: transparent;
  border-color: var(--line-strong);
  color: var(--ink);
}
.btn-outline:hover { background: var(--surface-subtle); }

.btn-subtle {
  background: var(--surface-subtle);
  color: var(--ink);
}
.btn-subtle:hover {
  background: color-mix(in srgb, var(--surface-subtle) 70%, var(--line-strong));
}

.ico-arrow { width: 13px; height: 13px; flex-shrink: 0; }
.ico-inline { width: 14px; height: 14px; flex-shrink: 0; }

/* Directory Table */
.dir-list {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.dir-row {
  display: grid;
  grid-template-columns: 36px minmax(195px, 1.15fr) 130px minmax(0, 1.8fr) 20px;
  align-items: center;
  gap: 14px;
  padding: 15px 20px;
  min-height: 52px;
  border-bottom: 1px solid var(--line);
  transition: background 0.15s ease;
}

.dir-row:last-child { border-bottom: none; }
.dir-row:hover { background: var(--surface-subtle); }

.dir-num {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--ink-3);
}

.dir-host {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.dir-kind {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 3px 8px;
  border-radius: 6px;
  justify-self: start;
  white-space: nowrap;
}

.dir-summary {
  font-size: 13.5px;
  color: var(--ink-2);
}

.dir-go {
  color: var(--ink-3);
  display: inline-flex;
  justify-self: end;
  transition: transform 0.15s ease, color 0.15s ease;
}
.dir-row:hover .dir-go {
  transform: translate(2px, -2px);
  color: var(--ink);
}

/* Principles */
.principles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.principle h3 {
  font-size: 15.5px;
  font-weight: 650;
  margin: 0 0 6px;
  letter-spacing: -0.01em;
}

.principle p {
  margin: 0;
  font-size: 14px;
  color: var(--ink-2);
}

/* Footer */
.site-footer {
  padding: 36px 0 56px;
  color: var(--ink-3);
  font-size: 13.5px;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}

.footer-links a {
  padding: 8px 2px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  transition: color 0.15s ease;
}
.footer-links a:hover { color: var(--ink); }

.is-hidden { display: none !important; }

/* Responsive */
@media (max-width: 900px) {
  .grid-tools { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dir-row {
    grid-template-columns: 30px minmax(0, 1fr) auto;
    grid-template-areas: "num host go" ". kind ." ". summary summary";
    row-gap: 4px;
  }
  .dir-num { grid-area: num; }
  .dir-host { grid-area: host; }
  .dir-go { grid-area: go; }
  .dir-kind { grid-area: kind; margin-top: 2px; }
  .dir-summary { grid-area: summary; }
}

@media (max-width: 720px) {
  .wrap { padding: 0 18px; }
  .header-inner { gap: 8px; }
  .nav { gap: 2px; }
  .nav a { padding: 10px 8px; font-size: 13.5px; }
  .nav a.nav-hide-sm, .nav-label-sm-hide { display: none; }
  .hero { padding: 48px 0 32px; }
  .section { padding: 40px 0; }
  .grid-apps, .grid-tools, .principles { grid-template-columns: 1fr; }
  .card-featured { grid-column: span 1; padding: 22px; }
  .hero-stats { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition: none !important; animation: none !important; }
}
`;

const THEME_INIT_SCRIPT = `<script>(function(){try{var t=localStorage.getItem('nb-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();</script>`;

const INTERACTIVE_SCRIPT = `<script>
(function () {
  var btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      var effective = cur || (sysDark ? 'dark' : 'light');
      var next = effective === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('nb-theme', next); } catch (e) {}
    });
  }

  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card[data-group]'));
  var appsSection = document.getElementById('apps');
  var toolsSection = document.getElementById('tools');

  function applyFilter(filter) {
    filterBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === filter ? 'true' : 'false');
    });
    var visibleApps = 0;
    var visibleTools = 0;
    cards.forEach(function (card) {
      var group = card.getAttribute('data-group');
      var show = filter === 'all' || group === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        if (group === 'ios') visibleApps++;
        else visibleTools++;
      }
    });
    if (appsSection) appsSection.classList.toggle('is-hidden', visibleApps === 0);
    if (toolsSection) toolsSection.classList.toggle('is-hidden', visibleTools === 0);
  }

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      applyFilter(b.getAttribute('data-filter'));
    });
  });
})();
</script>`;

function renderHtml() {
  const iosCount = catalog.apps.length;
  const webMacCount = catalog.tools.filter((t) => t.group === "web-mac").length;
  const ossCount = catalog.tools.filter((t) => t.group === "oss").length;
  const totalCount = iosCount + catalog.tools.length;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(catalog.site.title)}</title>
  <meta name="description" content="${esc(catalog.site.description)}">
  <link rel="canonical" href="${esc(catalog.site.url)}/">
  <meta name="theme-color" content="#F6F4EF" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0D0F13" media="(prefers-color-scheme: dark)">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(catalog.site.name)}">
  <meta property="og:title" content="${esc(catalog.site.title)}">
  <meta property="og:description" content="${esc(catalog.site.description)}">
  <meta property="og:url" content="${esc(catalog.site.url)}/">
  <meta property="og:image" content="${esc(catalog.site.url)}/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(catalog.site.title)}">
  <meta name="twitter:description" content="${esc(catalog.site.description)}">
  <meta name="twitter:image" content="${esc(catalog.site.url)}/og.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap" rel="stylesheet">
  ${THEME_INIT_SCRIPT}
  <style>${CSS}</style>
  <script type="application/ld+json">${buildJsonLd()}</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">nb</span>
        <span>navbytes</span>
      </a>
      <nav class="nav" aria-label="Primary">
        <a href="#apps">Apps</a>
        <a href="#tools">Tools</a>
        <a class="nav-hide-sm" href="#directory">Domains</a>
        <a href="${esc(catalog.site.github)}" target="_blank" rel="noopener" aria-label="GitHub">${GITHUB_ICON} <span class="nav-label-sm-hide">GitHub</span></a>
        <button id="theme-toggle" class="theme-btn" type="button" aria-label="Toggle color theme" title="Toggle light/dark theme">${THEME_ICONS}</button>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="wrap">
        <p class="eyebrow"><span class="live-dot" aria-hidden="true"></span> Independent software studio · navbytes.io</p>
        <h1>Calm, native software built to <em>last</em>.</h1>
        <p class="hero-sub">Six iPhone &amp; iPad apps on the App Store, macOS utilities, and open-source tools for AI-assisted workflows — crafted and maintained by ${esc(catalog.site.author)}.</p>
        <div class="hero-bar">
          <div class="filter-group" role="group" aria-label="Filter projects">
            <button class="filter-btn" type="button" data-filter="all" aria-pressed="true">All <span class="count">${totalCount}</span></button>
            <button class="filter-btn" type="button" data-filter="ios" aria-pressed="false">iOS &amp; iPadOS <span class="count">${iosCount}</span></button>
            <button class="filter-btn" type="button" data-filter="web-mac" aria-pressed="false">macOS &amp; Web <span class="count">${webMacCount}</span></button>
            <button class="filter-btn" type="button" data-filter="oss" aria-pressed="false">Open Source <span class="count">${ossCount}</span></button>
          </div>
          <div class="hero-stats" aria-hidden="true">
            <span>${iosCount} App Store apps</span>
            <span>·</span>
            <span>${catalog.directory.length} live hosts</span>
          </div>
        </div>
      </div>
    </section>

    <section id="apps" class="section">
      <div class="wrap">
        <div class="section-head">
          <div class="section-title-wrap">
            <span class="section-num">01</span>
            <h2>iPhone &amp; iPad Apps</h2>
          </div>
          <p class="section-note">Native SwiftUI apps, live on the App Store.</p>
        </div>
        <div class="grid-apps">
          ${catalog.apps.map(renderAppCard).join("\n")}
        </div>
      </div>
    </section>

    <section id="tools" class="section">
      <div class="wrap">
        <div class="section-head">
          <div class="section-title-wrap">
            <span class="section-num">02</span>
            <h2>macOS, Web &amp; Open Source</h2>
          </div>
          <p class="section-note">Developer tools, desktop launchers, and focused web utilities.</p>
        </div>
        <div class="grid-tools">
          ${catalog.tools.map(renderToolCard).join("\n")}
        </div>
      </div>
    </section>

    <section id="directory" class="section">
      <div class="wrap">
        <div class="section-head">
          <div class="section-title-wrap">
            <span class="section-num">03</span>
            <h2>Domain &amp; Endpoint Directory</h2>
          </div>
          <p class="section-note">Every public host and API routed across navbytes.io and companion domains.</p>
        </div>
        <div class="dir-list" role="list">
          ${catalog.directory.map(renderDirectoryRow).join("\n")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="principles">
          <div class="principle">
            <h3>Native first</h3>
            <p>Built with Swift, SwiftUI, and real platform conventions — fast offline, responsive to Dynamic Type, and free of cross-platform bloat.</p>
          </div>
          <div class="principle">
            <h3>Private by default</h3>
            <p>No ad SDKs, no dark patterns, and no forced accounts where local storage works. Kids' apps stay 100% offline with zero data collection.</p>
          </div>
          <div class="principle">
            <h3>Ready for AI agents</h3>
            <p>From plain-text task storage to Tripto's hosted MCP server, tools are designed so both humans and AI assistants can work cleanly together.</p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div>© ${catalog.site.year} ${esc(catalog.site.name)} · ${esc(catalog.site.author)}</div>
      <div class="footer-links">
        <a href="${esc(catalog.site.github)}" target="_blank" rel="noopener">GitHub</a>
        <a href="https://tripto.navbytes.io" target="_blank" rel="noopener">Tripto</a>
        <a href="https://tripto.navbytes.io/guides/ai-trip-planner-mcp" target="_blank" rel="noopener">Tripto MCP</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/sitemap.xml">sitemap.xml</a>
      </div>
    </div>
  </footer>
  ${INTERACTIVE_SCRIPT}
</body>
</html>`;
}

function render404() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found — navbytes</title>
  <meta name="robots" content="noindex">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  ${THEME_INIT_SCRIPT}
  <style>${CSS}
  .not-found { min-height: 70vh; display: grid; place-items: center; text-align: center; padding: 48px 24px; }
  .not-found h1 { font-family: var(--font-serif); font-weight: 400; font-size: clamp(2rem, 5vw, 3.2rem); margin: 0 0 12px; }
  .not-found p { color: var(--ink-2); margin: 0 0 24px; max-width: 44ch; }
  </style>
</head>
<body>
  <main class="not-found">
    <div>
      <p class="eyebrow" style="justify-content:center">404 · navbytes.io</p>
      <h1>Nothing lives at this path.</h1>
      <p>Looking for one of our apps or subdomains? Head back to the navbytes directory.</p>
      <a class="btn btn-primary" href="/">Back to navbytes.io</a>
    </div>
  </main>
</body>
</html>`;
}

function renderSitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${catalog.site.url}/</loc>
    <lastmod>${BUILD_DATE}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

function renderRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${catalog.site.url}/sitemap.xml
`;
}

function renderLlmsTxt() {
  const appsList = catalog.apps
    .map(
      (a) =>
        `- **${a.name}** (${a.url}) — ${a.tagline}. App Store: ${a.appStoreUrl}${
          a.secondaryUrl ? ` | ${a.secondaryLabel}: ${a.secondaryUrl}` : ""
        }`
    )
    .join("\n");

  const toolsList = catalog.tools
    .map((t) => `- **${t.name}** (${t.url}) — ${t.tagline}.`)
    .join("\n");

  const hostsList = catalog.directory
    .map((d) => `- \`${d.host}\` (${d.kind}) — ${d.summary} (${d.url})`)
    .join("\n");

  return `# navbytes

> Independent software studio by ${catalog.site.author} (${catalog.site.url}), building native Apple apps, macOS utilities, and open-source tools for AI-assisted workflows.

## iPhone & iPad Apps
${appsList}

## macOS, Web & Open Source Tools
${toolsList}

## Public Domains & Endpoints
${hostsList}

## Links
- Studio Home: ${catalog.site.url}
- GitHub: ${catalog.site.github}
- Sitemap: ${catalog.site.url}/sitemap.xml
`;
}

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#14161A"/>
  <rect x="3" y="3" width="58" height="58" rx="13" fill="none" stroke="#C85A2B" stroke-opacity="0.45" stroke-width="2"/>
  <text x="32" y="42" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="28" font-weight="700" fill="#F6F4EF" letter-spacing="-1.5">nb</text>
</svg>
`;

const MANIFEST = JSON.stringify(
  {
    name: "navbytes",
    short_name: "navbytes",
    start_url: "/",
    display: "browser",
    background_color: "#F6F4EF",
    theme_color: "#14161A",
    icons: [
      { src: "/favicon-96.png", sizes: "96x96", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  null,
  2
);

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, "index.html"), renderHtml(), "utf8");
fs.writeFileSync(path.join(publicDir, "404.html"), render404(), "utf8");
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), renderSitemap(), "utf8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), renderRobots(), "utf8");
fs.writeFileSync(path.join(publicDir, "llms.txt"), renderLlmsTxt(), "utf8");
fs.writeFileSync(path.join(publicDir, "favicon.svg"), FAVICON_SVG, "utf8");
fs.writeFileSync(path.join(publicDir, "site.webmanifest"), MANIFEST, "utf8");

console.log(`Built navbytes.io (${catalog.apps.length} apps, ${catalog.tools.length} tools, ${catalog.directory.length} hosts)`);
