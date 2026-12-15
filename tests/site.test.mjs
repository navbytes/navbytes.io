import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const catalog = JSON.parse(fs.readFileSync(path.join(rootDir, "data", "catalog.json"), "utf8"));

test("catalog URLs are valid HTTPS and every app icon exists locally", () => {
  for (const app of catalog.apps) {
    assert.match(app.url, /^https:\/\//, `app url invalid: ${app.slug}`);
    assert.match(app.appStoreUrl, /^https:\/\/apps\.apple\.com\/app\/id\d+$/, `App Store URL invalid: ${app.slug}`);
    const iconPath = path.join(publicDir, app.icon.replace(/^\//, ""));
    assert.ok(fs.existsSync(iconPath), `missing icon: ${iconPath}`);
  }
  for (const tool of catalog.tools) {
    assert.match(tool.url, /^https:\/\//, `tool url invalid: ${tool.slug}`);
  }
  for (const host of catalog.directory) {
    assert.match(host.url, /^https:\/\//, `directory url invalid: ${host.host}`);
  }
});

test("generated index.html has SEO metadata, structured data, and all subdomains", () => {
  const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
  assert.match(html, /<link rel="canonical" href="https:\/\/navbytes\.io\/">/);
  assert.match(html, /<meta property="og:image" content="https:\/\/navbytes\.io\/og\.png">/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /"MobileApplication"/);
  assert.match(html, /"Organization"/);

  for (const app of catalog.apps) {
    assert.ok(html.includes(app.url), `index.html missing app URL ${app.url}`);
    assert.ok(html.includes(app.appStoreUrl), `index.html missing App Store URL ${app.appStoreUrl}`);
  }
  for (const entry of catalog.directory) {
    assert.ok(html.includes(entry.host), `index.html missing directory host ${entry.host}`);
  }
});

test("sitemap.xml, robots.txt, llms.txt, 404.html, and raster assets exist", () => {
  for (const file of [
    "sitemap.xml",
    "robots.txt",
    "llms.txt",
    "404.html",
    "favicon.svg",
    "favicon-96.png",
    "apple-touch-icon.png",
    "og.png",
    "site.webmanifest",
  ]) {
    const p = path.join(publicDir, file);
    assert.ok(fs.existsSync(p), `missing generated file: ${file}`);
    assert.ok(fs.statSync(p).size > 0, `empty file: ${file}`);
  }

  const sitemap = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
  assert.match(sitemap, /<loc>https:\/\/navbytes\.io\/<\/loc>/);

  const robots = fs.readFileSync(path.join(publicDir, "robots.txt"), "utf8");
  assert.match(robots, /Sitemap: https:\/\/navbytes\.io\/sitemap\.xml/);

  const llms = fs.readFileSync(path.join(publicDir, "llms.txt"), "utf8");
  assert.ok(llms.includes("mcp.tripto.navbytes.io"));
});
