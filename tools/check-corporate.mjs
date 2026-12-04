import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { group, businessLines, navigation, mediaItems, legacyPaths, editorialArticles } from "./corporate-content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = path => readFileSync(resolve(root, path), "utf8");
const exists = path => existsSync(resolve(root, path));
const routes = ["/", ...navigation.map(n => n.path), "/direct-lending", ...editorialArticles.map(a => "/insights/" + a.slug)];
const files = routes.map(route => route === "/" ? "index.html" : route.slice(1) + ".html");
assert.equal(new Set(routes).size, 8 + editorialArticles.length);
assert(exists(group.mark.slice(1)), "Corporate brand mark missing");
assert(exists("corporate.css"), "Corporate CSS missing");
assert(exists("assets/pegasus-corporate-watermark-v1.png"), "Original modern Pegasus watermark missing");
const css = read("corporate.css");
assert(css.includes("--ink:#111e2d") && css.includes("--white:#fff"), "Design tokens changed");
assert(css.includes(".mobile-nav[open] .mobile-links"), "Responsive navigation missing");
assert(css.includes("@media(min-width:1600px)") && css.includes("aspect-ratio:3/1"), "Wide-screen architecture proportions missing");
assert(css.includes("body::before"), "Original Pegasus watermark missing");
assert(css.includes("body::before") && css.includes("pegasus-corporate-watermark-v1.png"), "Original Pegasus mark missing");
assert(exists("assets/corporate-architecture-v1.webp") && css.includes(".page.home::before"), "Homepage architecture background missing");

const titles = new Set();
for (const [i, file] of files.entries()) {
  const html = read(file);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, file + ": must have one H1");
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert(title && !titles.has(title), file + ": missing or duplicate title");
  titles.add(title);
  assert(html.includes('rel="canonical" href="' + group.domain + routes[i] + '"'), file + ": canonical mismatch");
  assert(html.includes('href="/corporate.css?v=7"'), file + ": missing corporate CSS");
  assert(html.includes("<details class=\"mobile-nav\">"), file + ": missing native mobile navigation");
  assert(html.includes("id=\"main\""), file + ": missing accessible main");
  assert(!/[↗→]/.test(html), file + ": use font-independent link icons");
  assert(!/Hollyline|Sky Lane|3802 Hollyline|12275 Sky Lane|<form\b|<iframe\b/i.test(html), file + ": unexpected project or application content");
  assert.equal((html.match(/<img\b/g) || []).length, 1, file + ": brand mark must be the only image");
  for (const nav of navigation) assert(html.includes('href="' + nav.path + '"'), file + ": missing navigation " + nav.path);
  for (const match of html.matchAll(/\b(?:href|src)="(\/[^"]*)"/g)) {
    const href = match[1].split(/[?#]/)[0];
    if (href === "/") continue;
    const path = href.slice(1);
    assert(exists(path) || exists(path + ".html"), file + ": unresolved route or asset " + href);
  }
}
const home = read("index.html");
const businesses = read("businesses.html");
for (const business of businessLines) {
  assert(home.includes(business.name) && businesses.includes(business.name), "Business missing: " + business.name);
  assert(home.includes(business.destination) && businesses.includes(business.destination), "Business destination mismatch");
}
const insights = read("insights.html");
for (const item of mediaItems) assert(insights.includes(item.destination.replace(/&/g, "&amp;")), "Media destination missing");
for (const a of editorialArticles) {
  assert(insights.includes('href="/insights/' + a.slug + '"'), "Editorial link missing");
  assert(read("insights/" + a.slug + ".html").includes(a.title), "Editorial page missing");
}
const sitemap = read("sitemap.xml");
for (const route of [...routes, ...legacyPaths]) assert(sitemap.includes("<loc>" + group.domain + route + "</loc>"), "Sitemap route missing: " + route);
assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length + legacyPaths.length, "Unexpected duplicate or missing sitemap URLs");
assert(read("capital-providers.html").includes('name="capital-provider-criteria"'), "Legacy lender form missing");
assert(read("financing-scenarios.html").includes('name="financing-scenario"'), "Legacy borrower form missing");
for (const route of legacyPaths) assert(exists(route.slice(1) + ".html"), "Legacy route missing");
console.log("PASS: " + routes.length + " corporate pages, shared brand/design/navigation, canonical URLs, editorial/media links, sitemap, and preserved legacy routes/forms.");
