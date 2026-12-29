import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { organizationSchema, group } from "./corporate-content.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URL");
const titles = new Set();
for (const url of urls) {
  const path = new URL(url).pathname;
  const html = read(path === "/" ? "index.html" : path.slice(1) + ".html");
  assert(html.includes(`rel="canonical" href="${url}"`), `${path}: canonical`);
  assert(!/name="robots" content="[^"]*noindex/.test(html), `${path}: noindex`);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert(title && !titles.has(title), `${path}: missing/duplicate title`);
  titles.add(title);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(m => JSON.parse(m[1]));
  assert.deepEqual(schemas.find(s => s["@type"] === "Organization"), organizationSchema,
    `${path}: conflicting organization identity`);
  for (const tag of ['property="og:image"', 'name="twitter:image"']) {
    assert(html.includes(`${tag} content="${group.domain}${group.socialImage}"`), `${path}: social image`);
  }
  assert(html.includes('name="twitter:card" content="summary_large_image"'), `${path}: twitter:card`);
  assert(html.includes(`href="tel:${group.phone}"`), `${path}: existing telephone lost`);
}
assert(existsSync(fileURLToPath(new URL(group.socialImage.slice(1), root))));
const homepage = read("index.html");
assert(homepage.includes('<title>' + group.seoTitle.replace(/&/g, "&amp;") + '</title>'), "Homepage title must identify PLG corporate");
assert(homepage.includes('<meta name="description" content="' + group.seoDescription + '">'));
assert(!organizationSchema.sameAs && !organizationSchema.subOrganization, "Separate Pegasus brands must not be asserted as PLG identity or legal subsidiaries");
assert.equal(organizationSchema.brand.length, 3);
assert.equal(organizationSchema.founder.sameAs.length, 1);
assert(organizationSchema.founder.sameAs[0].includes("/in/"), "Founder sameAs should be a personal profile");
const redirects = read("_redirects");
for (const alias of ["/borrowers", "/borrowers.html"]) assert(redirects.includes(alias + " /financing-scenarios 301"));
assert(redirects.includes("/go/* https://pegasuscng.com/go/:splat 200!"), "Existing CNG routes must remain");
const article = read("insights/building-for-the-long-term.html");
const articleSchemas = JSON.parse(article.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
assert(articleSchemas.some(s => s["@type"] === "Article" && s.datePublished === "2026-12-04"));
assert(articleSchemas.some(s => s["@type"] === "BreadcrumbList" && s.itemListElement.length === 3));
assert(read("thank-you.html").includes('content="noindex,nofollow"'));
assert(read("404.html").includes('content="noindex,nofollow"'));
assert(read("aapl.html").includes("conference has concluded"));

// Optional execution against local HTTP server; no production requests or form submissions.
const base = process.argv[2];
if (base) {
  const parsed = new URL(base);
  assert(["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname), "Local verification only");
  for (const url of urls) {
    const path = new URL(url).pathname;
    for (const variant of path === "/" ? ["/"] : [path, path + "/"]) {
      const response = await fetch(new URL(variant, base), { redirect: "manual" });
      assert.equal(response.status, 200, `${variant}: HTTP status`);
      assert((await response.text()).includes(`rel="canonical" href="${url}"`), `${variant}: wrong page`);
    }
    const alias = path === "/" ? "/index.html" : path + ".html";
    const response = await fetch(new URL(alias + "?utm_source=audit", base), { redirect: "manual" });
    assert.equal(response.status, 301, `${alias}: permanent redirect`);
    const location = new URL(response.headers.get("location"), base);
    assert.equal(location.pathname, path, `${alias}: redirect target`);
    assert.equal(location.searchParams.get("utm_source"), "audit", `${alias}: query preservation`);
    const followed = await fetch(new URL(alias, base));
    assert.equal(followed.status, 200, `${alias}: redirect loop or missing target`);
  }
  for (const path of ["/opportunity", "/project.html", "/borrowers", "/borrowers.html"]) {
    const response = await fetch(new URL(path, base), { redirect: "manual" });
    assert.equal(response.status, 301);
    assert.equal(new URL(response.headers.get("location"), base).pathname, "/financing-scenarios");
  }
  for (const blocked of ["/CLAUDE.md", "/README.md", "/tools/generate-corporate.mjs", "/tools/corporate-content.mjs"]) {
    assert.equal((await fetch(new URL(blocked, base))).status, 404, `${blocked}: must be blocked with 404`);
  }
  assert.equal((await fetch(new URL("/technical-audit-missing-page", base))).status, 404);
  assert.equal((await fetch(new URL(group.socialImage, base))).status, 200);
  process.stdout.write("PASS: Local HTTP canonical/slash routes, .html 301s, internal file 404 blocks, legacy redirects, 404 and social asset.\n");
}
process.stdout.write(`PASS: ${urls.length} sitemap pages, consistent schema, social metadata, telephone, article and archive checks.\n`);
